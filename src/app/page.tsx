import Link from "next/link";
import { Calendar, BookMarked, Settings as SettingsIcon } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { calculateStreak } from "@/lib/streak";
import { TOTAL_LESSONS, LESSONS_PER_WEEK } from "@/lib/constants";
import { StreakCard } from "@/components/dashboard/StreakCard";
import { TodayLessonCard } from "@/components/dashboard/TodayLessonCard";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import { PrincipleQuote } from "@/components/dashboard/PrincipleQuote";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const user = await getCurrentUser();

  // Run reads in parallel — single-user, low contention.
  const [allLessons, progressRows, activityRows] = await Promise.all([
    prisma.lesson.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        order: true,
        week: true,
        day: true,
        title: true,
        technicalName: true,
        estimatedMinutes: true,
      },
    }),
    prisma.lessonProgress.findMany({
      where: { userId: user.id },
      select: { lessonId: true, completedAt: true, conceptViewedAt: true },
    }),
    prisma.dailyActivity.findMany({
      where: { userId: user.id },
      select: { date: true },
    }),
  ]);

  const completedSet = new Set(
    progressRows.filter((p) => p.completedAt).map((p) => p.lessonId)
  );
  const inProgressSet = new Set(
    progressRows
      .filter((p) => !p.completedAt && p.conceptViewedAt)
      .map((p) => p.lessonId)
  );

  // "Today's lesson" = first lesson by global order that isn't completed yet.
  const nextLesson = allLessons.find((l) => !completedSet.has(l.id)) ?? null;
  const todayCard = nextLesson
    ? {
        id: nextLesson.id,
        week: nextLesson.week,
        day: nextLesson.day,
        title: nextLesson.title,
        technicalName: nextLesson.technicalName,
        estimatedMinutes: nextLesson.estimatedMinutes,
        hasProgress: inProgressSet.has(nextLesson.id),
      }
    : null;

  const streak = calculateStreak(activityRows.map((a) => a.date));
  const totalDone = completedSet.size;

  // Week progress = % of current week completed (based on next lesson's week,
  // or last seeded week if all complete).
  const currentWeek =
    nextLesson?.week ?? allLessons[allLessons.length - 1]?.week ?? 1;
  const weekDone = allLessons.filter(
    (l) => l.week === currentWeek && completedSet.has(l.id)
  ).length;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <header className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">English Mastery</p>
          <h1 className="mt-1 text-3xl font-semibold">Chào, {user.name}.</h1>
        </div>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/schedule"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 hover:bg-muted-bg transition-colors"
          >
            <Calendar className="h-4 w-4" />
            Schedule
          </Link>
          <Link
            href="/sentences"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 hover:bg-muted-bg transition-colors text-muted"
            aria-disabled="true"
            title="Day 5"
          >
            <BookMarked className="h-4 w-4" />
            Sentences
          </Link>
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 hover:bg-muted-bg transition-colors text-muted"
            aria-disabled="true"
            title="Day 5"
          >
            <SettingsIcon className="h-4 w-4" />
            Settings
          </Link>
        </nav>
      </header>

      <div className="space-y-5">
        <TodayLessonCard lesson={todayCard} />

        <div className="grid gap-4 sm:grid-cols-3">
          <StreakCard streak={streak} />
          <ProgressCard
            label="Tổng tiến độ"
            done={totalDone}
            total={TOTAL_LESSONS}
            hint="120 lessons / 6 tháng"
          />
          <ProgressCard
            label={`Week ${currentWeek}`}
            done={weekDone}
            total={LESSONS_PER_WEEK}
          />
        </div>

        <PrincipleQuote />
      </div>
    </main>
  );
}
