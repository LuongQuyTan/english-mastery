import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

/**
 * Temporary landing — Day 3 only.
 * Day 4 replaces this with the real Dashboard (streak, progress, today's lesson).
 */
export default async function TempLanding() {
  const user = await getCurrentUser();
  const lessons = await prisma.lesson.findMany({
    orderBy: { order: "asc" },
    select: { id: true, title: true, week: true, day: true, order: true },
  });

  const progress = await prisma.lessonProgress.findMany({
    where: { userId: user.id },
    select: { lessonId: true, completedAt: true },
  });
  const completedSet = new Set(
    progress.filter((p) => p.completedAt).map((p) => p.lessonId)
  );

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm text-muted">English Mastery · Day 3 scaffold</p>
        <h1 className="mt-1 text-3xl font-semibold">Chào {user.name}.</h1>
        <p className="mt-2 text-muted">
          Dashboard thật sẽ build ở Day 4. Tạm thời chọn lesson bên dưới để test.
        </p>
      </header>

      <ul className="divide-y divide-border rounded-lg border border-border bg-white">
        {lessons.map((l) => {
          const completed = completedSet.has(l.id);
          return (
            <li key={l.id}>
              <Link
                href={`/lesson/${l.id}`}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted-bg/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs text-muted tabular-nums">
                    W{l.week} · D{l.day} · #{l.order}
                    {completed && (
                      <span className="ml-2 text-accent">✓ completed</span>
                    )}
                  </p>
                  <p className="truncate font-medium">{l.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted shrink-0" />
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
