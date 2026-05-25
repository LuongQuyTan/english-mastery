import Link from "next/link";
import { Trophy, RefreshCw, ArrowRight } from "lucide-react";

type SentenceSnapshot = {
  prompt: string;
  userAnswer: string;
  sampleAnswer: string;
};

type Props = {
  week: number;
  score: number;
  total: number;
  takenAt: Date;
  sentences: SentenceSnapshot[];
  attemptCount: number;
};

export function WeeklyQuizResult({
  week,
  score,
  total,
  takenAt,
  sentences,
  attemptCount,
}: Props) {
  const pct = Math.round((score / total) * 100);
  const tone =
    pct >= 80
      ? { label: "Excellent.", color: "text-accent", bg: "bg-success-bg", border: "border-accent/40" }
      : pct >= 60
      ? { label: "Solid.", color: "text-primary", bg: "bg-primary/5", border: "border-primary/40" }
      : { label: "Cần luyện thêm.", color: "text-warning", bg: "bg-amber-50", border: "border-warning/40" };

  return (
    <div className="space-y-5">
      <section className={`rounded-lg border ${tone.border} ${tone.bg} p-6`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className={`flex items-center gap-2 ${tone.color}`}>
              <Trophy className="h-5 w-5" />
              <span className="font-medium">{tone.label}</span>
            </div>
            <p className="mt-3 text-4xl font-semibold tabular-nums">
              {score} <span className="text-xl text-muted">/ {total}</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              Attempt #{attemptCount} · {new Intl.DateTimeFormat("vi-VN", {
                dateStyle: "medium",
                timeStyle: "short",
              }).format(takenAt)}
            </p>
          </div>
          <Link
            href={`/review/${week}?retake=1`}
            className="inline-flex items-center gap-1 text-sm text-foreground hover:text-primary transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Retake
          </Link>
        </div>
      </section>

      {sentences.length > 0 && (
        <section className="rounded-lg border border-border bg-white p-5">
          <h2 className="text-sm font-medium mb-1">
            Random câu bạn đã viết tuần này
          </h2>
          <p className="text-xs text-muted mb-4">
            Đọc lại để tự đánh giá tiến bộ — không phải lessons mới, chỉ là gương cho chính mình.
          </p>
          <div className="space-y-4">
            {sentences.map((s, i) => (
              <div
                key={i}
                className="border-l-2 border-primary/30 pl-3 space-y-1"
              >
                <p className="text-xs text-muted">{s.prompt}</p>
                <p className="font-serif text-sm">→ {s.userAnswer}</p>
                <p className="font-serif text-xs text-muted">
                  sample: {s.sampleAnswer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
      >
        Về Dashboard
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
