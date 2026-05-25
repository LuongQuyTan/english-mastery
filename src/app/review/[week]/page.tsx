import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getQuizForWeek } from "@/lib/quiz";
import { LESSONS_PER_WEEK } from "@/lib/constants";
import { WeeklyQuiz } from "@/components/review/WeeklyQuiz";
import { WeeklyQuizResult } from "@/components/review/WeeklyQuizResult";

export const dynamic = "force-dynamic";

export default async function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ week: string }>;
  searchParams: Promise<{ retake?: string }>;
}) {
  const { week: weekStr } = await params;
  const { retake } = await searchParams;
  const week = Number.parseInt(weekStr, 10);
  if (!Number.isFinite(week) || week < 1 || week > 24) notFound();

  const quiz = getQuizForWeek(week);
  if (!quiz) notFound();

  const user = await getCurrentUser();

  // Gate: all 5 lessons of this week must be completed
  const weekLessons = await prisma.lesson.findMany({
    where: { week },
    select: { id: true },
  });
  const completedCount = await prisma.lessonProgress.count({
    where: {
      userId: user.id,
      lessonId: { in: weekLessons.map((l) => l.id) },
      completedAt: { not: null },
    },
  });
  const weekComplete = completedCount === LESSONS_PER_WEEK;

  const previousResults = await prisma.weeklyQuizResult.findMany({
    where: { userId: user.id, week },
    orderBy: { takenAt: "desc" },
  });
  const latest = previousResults[0] ?? null;

  // 3 random sentences from this week's lessons (only if user has any)
  const weekSentences = await prisma.userSentence.findMany({
    where: { userId: user.id, lessonId: { in: weekLessons.map((l) => l.id) } },
    select: { prompt: true, userAnswer: true, sampleAnswer: true },
  });
  const randomThree = pickRandom(weekSentences, 3);

  // If a result exists and user didn't request retake → show result page
  const showResult = latest && retake !== "1";
  if (retake === "1" && !weekComplete) {
    // Don't allow retake if week is locked (shouldn't happen, but defensive)
    redirect(`/review/${week}`);
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <header className="mb-6">
        <Link
          href="/schedule"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Schedule
        </Link>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold">
          Weekly Review · Week {week}
        </h1>
        <p className="mt-1 text-sm text-muted">{quiz.title}</p>
      </header>

      {!weekComplete ? (
        <LockedCard week={week} completedCount={completedCount} />
      ) : showResult && latest ? (
        <WeeklyQuizResult
          week={week}
          score={latest.score}
          total={quiz.questions.length}
          takenAt={latest.takenAt}
          sentences={randomThree}
          attemptCount={previousResults.length}
        />
      ) : (
        <WeeklyQuiz week={week} questions={quiz.questions} />
      )}
    </main>
  );
}

function LockedCard({ week, completedCount }: { week: number; completedCount: number }) {
  return (
    <section className="rounded-lg border border-border bg-muted-bg/40 p-8 text-center">
      <Lock className="mx-auto h-8 w-8 text-muted mb-3" />
      <h2 className="font-medium mb-1">Quiz tuần {week} chưa mở</h2>
      <p className="text-sm text-muted mb-4">
        Hoàn thành cả 5 lessons tuần này trước. Bạn đã xong {completedCount}/{LESSONS_PER_WEEK}.
      </p>
      <Link
        href="/schedule"
        className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary-hover"
      >
        Về Schedule
      </Link>
    </section>
  );
}

function pickRandom<T>(arr: T[], n: number): T[] {
  if (arr.length <= n) return arr;
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}
