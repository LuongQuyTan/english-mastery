import Link from "next/link";
import { ArrowLeft, BookMarked } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { SentencesFilter } from "@/components/sentences/SentencesFilter";
import { SentenceCard } from "@/components/sentences/SentenceCard";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  q?: string;
  lesson?: string;
  status?: string;
}>;

export default async function SentencesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const user = await getCurrentUser();
  const q = params.q?.trim() ?? "";
  const lessonId = params.lesson?.trim();
  const status = params.status === "pass" || params.status === "improve" ? params.status : undefined;

  // Filter conditions — built in JS, applied to Prisma where clause.
  const where: Prisma.UserSentenceWhereInput = {
    userId: user.id,
    ...(lessonId ? { lessonId } : {}),
    ...(status ? { selfAssessment: status } : {}),
    ...(q
      ? {
          OR: [
            { prompt: { contains: q, mode: "insensitive" } },
            { userAnswer: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [sentences, lessonOptions] = await Promise.all([
    prisma.userSentence.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        // Pull lesson title/week/day in one query
      },
    }),
    prisma.lesson.findMany({
      where: { progress: { some: { userId: user.id } } }, // only lessons user has touched
      orderBy: { order: "asc" },
      select: { id: true, week: true, day: true, title: true },
    }),
  ]);

  // Build a lesson map for display (sentences don't include lesson via Prisma relation).
  const allLessonIds = [...new Set(sentences.map((s) => s.lessonId))];
  const lessonsForCards = await prisma.lesson.findMany({
    where: { id: { in: allLessonIds } },
    select: { id: true, week: true, day: true, title: true },
  });
  const lessonMap = new Map(lessonsForCards.map((l) => [l.id, l]));

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <header className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <h1 className="mt-1 flex items-center gap-2 text-2xl sm:text-3xl font-semibold">
          <BookMarked className="h-6 w-6 text-primary" />
          My Sentences
        </h1>
        <p className="mt-1 text-sm text-muted">
          {sentences.length} câu của bạn — built up over time, đây là tài sản học tập của riêng bạn.
        </p>
      </header>

      <div className="mb-6">
        <SentencesFilter
          lessonOptions={lessonOptions.map((l) => ({
            id: l.id,
            label: `W${l.week}D${l.day} · ${truncate(l.title, 50)}`,
          }))}
        />
      </div>

      {sentences.length === 0 ? (
        <EmptyState
          hasFilter={!!(q || lessonId || status)}
        />
      ) : (
        <div className="space-y-4">
          {sentences.map((s) => {
            const lesson = lessonMap.get(s.lessonId);
            return (
              <SentenceCard
                key={s.id}
                prompt={s.prompt}
                userAnswer={s.userAnswer}
                sampleAnswer={s.sampleAnswer}
                selfAssessment={s.selfAssessment as "pass" | "improve"}
                createdAt={s.createdAt}
                lessonId={s.lessonId}
                lessonTitle={lesson?.title ?? "Unknown lesson"}
                lessonWeek={lesson?.week ?? 0}
                lessonDay={lesson?.day ?? 0}
              />
            );
          })}
        </div>
      )}
    </main>
  );
}

function EmptyState({ hasFilter }: { hasFilter: boolean }) {
  return (
    <div className="rounded-lg border border-dashed border-border p-10 text-center">
      <p className="text-muted">
        {hasFilter
          ? "Không có câu nào khớp với filter. Thử clear filter."
          : "Chưa có câu nào. Hoàn thành Produce section trong 1 lesson để bắt đầu."}
      </p>
    </div>
  );
}

function truncate(s: string, n: number): string {
  return s.length <= n ? s : s.slice(0, n - 1) + "…";
}
