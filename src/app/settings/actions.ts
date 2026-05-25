"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

/**
 * Wipe all user activity but keep User + Lesson rows intact.
 * Returns the deletion counts so the UI can show a confirmation.
 */
export async function resetProgress() {
  const user = await getCurrentUser();

  const [sentences, progress, daily, quiz] = await prisma.$transaction([
    prisma.userSentence.deleteMany({ where: { userId: user.id } }),
    prisma.lessonProgress.deleteMany({ where: { userId: user.id } }),
    prisma.dailyActivity.deleteMany({ where: { userId: user.id } }),
    prisma.weeklyQuizResult.deleteMany({ where: { userId: user.id } }),
  ]);

  revalidatePath("/");
  revalidatePath("/schedule");
  revalidatePath("/sentences");
  revalidatePath("/settings");

  return {
    sentencesDeleted: sentences.count,
    progressDeleted: progress.count,
    dailyDeleted: daily.count,
    quizDeleted: quiz.count,
  };
}
