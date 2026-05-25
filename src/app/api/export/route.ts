import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

/**
 * Export full user data as JSON. Single-user app — auth is implicit.
 * The endpoint is GET so the browser can trigger a normal download.
 */
export async function GET() {
  const user = await getCurrentUser();

  const [progress, sentences, daily, quiz] = await Promise.all([
    prisma.lessonProgress.findMany({
      where: { userId: user.id },
      orderBy: { lessonId: "asc" },
    }),
    prisma.userSentence.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
    }),
    prisma.dailyActivity.findMany({
      where: { userId: user.id },
      orderBy: { date: "asc" },
    }),
    prisma.weeklyQuizResult.findMany({
      where: { userId: user.id },
      orderBy: { week: "asc" },
    }),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    user: { id: user.id, name: user.name, createdAt: user.createdAt },
    lessonProgress: progress,
    sentences,
    dailyActivity: daily,
    weeklyQuizResults: quiz,
  };

  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `english-mastery-${dateStamp}.json`;

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
