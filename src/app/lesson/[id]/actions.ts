"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import type { SelfAssessment } from "@/lib/lesson-types";
import { revalidatePath } from "next/cache";

/**
 * Ensures a LessonProgress row exists for (user, lesson). Returns it.
 * Called by every mutation as a guard so we never operate on a missing row.
 */
async function ensureProgress(userId: string, lessonId: string) {
  return prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    update: {},
    create: { userId, lessonId },
  });
}

export async function markConceptViewed(lessonId: string) {
  const user = await getCurrentUser();
  await ensureProgress(user.id, lessonId);
  await prisma.lessonProgress.update({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    data: { conceptViewedAt: new Date() },
  });
}

export async function markRecognizeDone(lessonId: string) {
  const user = await getCurrentUser();
  await ensureProgress(user.id, lessonId);
  await prisma.lessonProgress.update({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    data: { recognizeDoneAt: new Date() },
  });
}

type SaveSentenceInput = {
  lessonId: string;
  exerciseId: string;
  prompt: string;
  userAnswer: string;
  sampleAnswer: string;
  selfAssessment: SelfAssessment;
};

/**
 * Save (or replace) the user's produced sentence for one exercise.
 * If after saving all 3 produce exercises have an entry, mark
 * produceDoneAt — this is what gates the "Complete lesson" button.
 */
export async function saveSentence(input: SaveSentenceInput) {
  const user = await getCurrentUser();
  const { lessonId, exerciseId, prompt, userAnswer, sampleAnswer, selfAssessment } = input;

  await ensureProgress(user.id, lessonId);

  // Replace prior answer for this (user, lesson, exercise) to keep one row per exercise.
  const existing = await prisma.userSentence.findFirst({
    where: { userId: user.id, lessonId, exerciseId },
    select: { id: true },
  });

  if (existing) {
    await prisma.userSentence.update({
      where: { id: existing.id },
      data: { prompt, userAnswer, sampleAnswer, selfAssessment },
    });
  } else {
    await prisma.userSentence.create({
      data: {
        userId: user.id,
        lessonId,
        exerciseId,
        prompt,
        userAnswer,
        sampleAnswer,
        selfAssessment,
      },
    });
  }

  // Check produce completion: count distinct exerciseIds saved for this lesson.
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { produceExercises: true },
  });
  const produceList = Array.isArray(lesson?.produceExercises)
    ? (lesson!.produceExercises as Array<{ id: string }>)
    : [];
  const requiredIds = new Set(produceList.map((p) => p.id));

  const saved = await prisma.userSentence.findMany({
    where: { userId: user.id, lessonId },
    select: { exerciseId: true },
  });
  const savedIds = new Set(saved.map((s) => s.exerciseId));

  const allDone = [...requiredIds].every((id) => savedIds.has(id));
  if (allDone) {
    await prisma.lessonProgress.update({
      where: { userId_lessonId: { userId: user.id, lessonId } },
      data: { produceDoneAt: new Date() },
    });
  }

  revalidatePath(`/lesson/${lessonId}`);
}

/**
 * Persist accumulated time-on-page.
 * Client sends the running total — we replace (not increment) to avoid race
 * conditions on tab visibility flips. Single-user app, no concurrency concern.
 */
export async function flushTimeSpent(lessonId: string, totalSeconds: number) {
  const user = await getCurrentUser();
  await ensureProgress(user.id, lessonId);

  // Safety: never go backwards (rounding / race on reload).
  const current = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    select: { timeSpentSeconds: true },
  });
  const next = Math.max(current?.timeSpentSeconds ?? 0, Math.floor(totalSeconds));

  await prisma.lessonProgress.update({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    data: { timeSpentSeconds: next },
  });
}

/**
 * Finalize the lesson. Requires produceDoneAt to be set.
 * Also bumps today's DailyActivity (lessonsCompleted + totalMinutes).
 */
export async function completeLesson(lessonId: string) {
  const user = await getCurrentUser();

  const progress = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: user.id, lessonId } },
  });
  if (!progress?.produceDoneAt) {
    throw new Error("Cannot complete lesson — Produce section not finished yet.");
  }
  if (progress.completedAt) {
    return; // already completed, idempotent
  }

  const now = new Date();
  await prisma.lessonProgress.update({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    data: { completedAt: now },
  });

  // Date-only (drop time portion) to bucket activity by day.
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const minutes = Math.max(1, Math.round(progress.timeSpentSeconds / 60));

  await prisma.dailyActivity.upsert({
    where: { userId_date: { userId: user.id, date: today } },
    update: {
      lessonsCompleted: { increment: 1 },
      totalMinutes: { increment: minutes },
    },
    create: {
      userId: user.id,
      date: today,
      lessonsCompleted: 1,
      totalMinutes: minutes,
    },
  });

  revalidatePath("/");
  revalidatePath(`/lesson/${lessonId}`);
}
