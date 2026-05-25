import Link from "next/link";
import { CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";

type Props = {
  prompt: string;
  userAnswer: string;
  sampleAnswer: string;
  selfAssessment: "pass" | "improve";
  createdAt: Date;
  lessonId: string;
  lessonTitle: string;
  lessonWeek: number;
  lessonDay: number;
};

export function SentenceCard({
  prompt,
  userAnswer,
  sampleAnswer,
  selfAssessment,
  createdAt,
  lessonId,
  lessonTitle,
  lessonWeek,
  lessonDay,
}: Props) {
  const isPass = selfAssessment === "pass";

  return (
    <article className="rounded-lg border border-border bg-white p-5 space-y-4">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            href={`/lesson/${lessonId}`}
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            W{lessonWeek} · D{lessonDay} · {lessonTitle}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
          <p className="mt-2 text-sm leading-relaxed font-medium">{prompt}</p>
        </div>
        <Badge isPass={isPass} />
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted mb-1">
            Câu của tôi
          </p>
          <p className="font-serif text-sm leading-relaxed">{userAnswer}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted mb-1">
            Sample
          </p>
          <p className="font-serif text-sm leading-relaxed text-foreground/70">
            {sampleAnswer}
          </p>
        </div>
      </div>

      <p className="text-xs text-muted tabular-nums">
        {formatDate(createdAt)}
      </p>
    </article>
  );
}

function Badge({ isPass }: { isPass: boolean }) {
  if (isPass) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-accent/40 bg-success-bg px-2 py-1 text-xs text-accent shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Đạt
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-warning/40 bg-amber-50 px-2 py-1 text-xs text-warning shrink-0">
      <AlertCircle className="h-3.5 w-3.5" />
      Cần improve
    </span>
  );
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}
