import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  asRecognizeExercises,
  asProduceExercises,
} from "@/lib/lesson-types";
import { LessonShell } from "@/components/lesson/LessonShell";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic"; // single-user, always read fresh

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [user, lesson] = await Promise.all([
    getCurrentUser(),
    prisma.lesson.findUnique({ where: { id } }),
  ]);

  if (!lesson) notFound();

  // Ensure a progress row exists for this user+lesson combo before render
  // so client-side mutations don't race with the first upsert.
  const progress = await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
    update: {},
    create: { userId: user.id, lessonId: lesson.id },
  });

  const savedSentences = await prisma.userSentence.findMany({
    where: { userId: user.id, lessonId: lesson.id },
    orderBy: { createdAt: "asc" },
  });

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-10">
      <div className="mb-6 flex items-center justify-between text-sm text-muted">
        <Link
          href="/"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <span>
          Week {lesson.week} · Day {lesson.day} · Lesson {lesson.order}/120
        </span>
      </div>

      <LessonShell
        lesson={{
          id: lesson.id,
          title: lesson.title,
          technicalName: lesson.technicalName,
          conceptMd: lesson.conceptMd,
          estimatedMinutes: lesson.estimatedMinutes,
          recognizeExercises: asRecognizeExercises(lesson.recognizeExercises),
          produceExercises: asProduceExercises(lesson.produceExercises),
        }}
        initialProgress={{
          conceptViewedAt: progress.conceptViewedAt,
          recognizeDoneAt: progress.recognizeDoneAt,
          produceDoneAt: progress.produceDoneAt,
          completedAt: progress.completedAt,
          timeSpentSeconds: progress.timeSpentSeconds,
        }}
        savedSentences={savedSentences.map((s) => ({
          exerciseId: s.exerciseId,
          userAnswer: s.userAnswer,
          selfAssessment: s.selfAssessment as "pass" | "improve",
        }))}
      />
    </main>
  );
}
