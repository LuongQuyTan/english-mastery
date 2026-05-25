"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

type AnswerSnapshot = {
  questionId: string;
  selected: number;
  correct: number;
};

export async function saveQuizResult(input: {
  week: number;
  score: number;
  answers: AnswerSnapshot[];
}) {
  const user = await getCurrentUser();
  const { week, score, answers } = input;

  // We keep ALL attempts (one row per try) so user can see improvement over time.
  await prisma.weeklyQuizResult.create({
    data: {
      userId: user.id,
      week,
      score,
      answers: answers as never,
    },
  });

  revalidatePath(`/review/${week}`);
  revalidatePath("/");
  revalidatePath("/schedule");
}
