import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { TOTAL_LESSONS, TOTAL_WEEKS, LESSONS_PER_WEEK } from "@/lib/constants";
import { hasQuizForWeek } from "@/lib/quiz";
import {
  ScheduleGrid,
  type LessonStatus,
  type ScheduleLesson,
  type WeekQuizState,
} from "@/components/schedule/ScheduleGrid";

export const dynamic = "force-dynamic";

export default async function SchedulePage() {
  const user = await getCurrentUser();

  const [allLessons, progressRows, quizResults] = await Promise.all([
    prisma.lesson.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        order: true,
        week: true,
        day: true,
        title: true,
      },
    }),
    prisma.lessonProgress.findMany({
      where: { userId: user.id },
      select: { lessonId: true, completedAt: true, conceptViewedAt: true },
    }),
    prisma.weeklyQuizResult.findMany({
      where: { userId: user.id },
      select: { week: true },
      distinct: ["week"],
    }),
  ]);

  const progressByLessonId = new Map(
    progressRows.map((p) => [p.lessonId, p])
  );

  // Compute status per seeded lesson + populate map for ALL 1..120 orders.
  const statusByOrder = new Map<number, LessonStatus>();
  let previousDone = true; // lesson #1's prerequisite is "always done"

  for (const lesson of allLessons) {
    const p = progressByLessonId.get(lesson.id);
    let status: LessonStatus;
    if (p?.completedAt) {
      status = "done";
    } else if (p?.conceptViewedAt) {
      status = "in_progress";
    } else if (previousDone) {
      status = "available";
    } else {
      status = "locked";
    }
    statusByOrder.set(lesson.order, status);
    previousDone = status === "done";
  }

  const completedCount = [...statusByOrder.values()].filter(
    (s) => s === "done"
  ).length;
  const seededCount = allLessons.length;

  // Quiz state per week:
  //  - 'unseeded' if no quiz content exists for that week
  //  - 'taken'    if user has at least one WeeklyQuizResult for that week
  //  - 'available' if all 5 lessons of the week are completed
  //  - 'locked'   otherwise
  const takenWeeks = new Set(quizResults.map((q) => q.week));
  const lessonsByWeek = new Map<number, string[]>();
  for (const l of allLessons) {
    const arr = lessonsByWeek.get(l.week) ?? [];
    arr.push(l.id);
    lessonsByWeek.set(l.week, arr);
  }
  const doneLessonIds = new Set(
    progressRows.filter((p) => p.completedAt).map((p) => p.lessonId)
  );
  const quizStateByWeek = new Map<number, WeekQuizState>();
  for (let w = 1; w <= TOTAL_WEEKS; w++) {
    if (!hasQuizForWeek(w)) {
      quizStateByWeek.set(w, "unseeded");
      continue;
    }
    if (takenWeeks.has(w)) {
      quizStateByWeek.set(w, "taken");
      continue;
    }
    const weekLessonIds = lessonsByWeek.get(w) ?? [];
    const allDone =
      weekLessonIds.length === LESSONS_PER_WEEK &&
      weekLessonIds.every((id) => doneLessonIds.has(id));
    quizStateByWeek.set(w, allDone ? "available" : "locked");
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-12">
      <header className="mb-6 flex items-end justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold">
            6-month roadmap
          </h1>
          <p className="mt-1 text-sm text-muted">
            {completedCount} / {TOTAL_LESSONS} completed · {seededCount} lessons
            seeded · 110 coming soon
          </p>
        </div>
      </header>

      <Legend />

      <div className="mt-6">
        <ScheduleGrid
          lessons={allLessons as ScheduleLesson[]}
          statusByOrder={statusByOrder}
          quizStateByWeek={quizStateByWeek}
        />
      </div>

      <p className="mt-6 text-xs text-muted">
        Lessons unlock theo thứ tự — hoàn thành lesson trước để mở lesson sau.
      </p>
    </main>
  );
}

function Legend() {
  const items: Array<{ label: string; className: string }> = [
    { label: "Done", className: "bg-success-bg border-accent/40" },
    { label: "Đang dở", className: "bg-primary/5 border-primary/40" },
    { label: "Available", className: "bg-white border-border" },
    { label: "Locked", className: "bg-muted-bg/40 border-border" },
    { label: "Coming soon", className: "bg-transparent border-dashed border-border" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5">
          <span className={`inline-block h-3 w-3 rounded-sm border ${it.className}`} />
          {it.label}
        </span>
      ))}
    </div>
  );
}
