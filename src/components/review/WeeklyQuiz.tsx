"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle, ChevronRight, Send } from "lucide-react";
import type { QuizQuestion } from "@/lib/quiz";
import { saveQuizResult } from "@/app/review/[week]/actions";

type Props = {
  week: number;
  questions: QuizQuestion[];
};

export function WeeklyQuiz({ week, questions }: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, true>>({});
  const [submitting, setSubmitting] = useState(false);

  const current = questions[index];
  const total = questions.length;
  const isLast = index === total - 1;
  const selected = answers[current.id];
  const isRevealed = !!revealed[current.id];

  const score = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctAnswer ? sum + 1 : sum),
    0
  );
  const answeredAll = questions.every((q) => answers[q.id] !== undefined);

  function pick(i: number) {
    if (isRevealed) return;
    setAnswers((prev) => ({ ...prev, [current.id]: i }));
  }

  function checkAnswer() {
    if (selected === undefined) return;
    setRevealed((prev) => ({ ...prev, [current.id]: true }));
  }

  function nextQuestion() {
    if (isLast) return;
    setIndex((i) => i + 1);
  }

  async function handleSubmit() {
    if (!answeredAll) return;
    setSubmitting(true);
    try {
      await saveQuizResult({
        week,
        score,
        answers: questions.map((q) => ({
          questionId: q.id,
          selected: answers[q.id],
          correct: q.correctAnswer,
        })),
      });
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-lg border border-border bg-white">
      <header className="flex items-center justify-between px-5 py-4 border-b border-border">
        <span className="font-medium">Câu {index + 1} / {total}</span>
        <span className="text-sm text-muted tabular-nums">
          Đã trả lời: {Object.keys(answers).length} / {total}
        </span>
      </header>

      <div className="px-5 py-6 space-y-4">
        <p className="text-base leading-relaxed">{current.scenario}</p>

        <div className="space-y-2">
          {current.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === current.correctAnswer;
            let className =
              "w-full rounded-md border px-4 py-2.5 text-left text-sm transition-colors ";
            if (isRevealed && isCorrect) {
              className += "border-accent bg-success-bg text-accent";
            } else if (isRevealed && isSelected && !isCorrect) {
              className += "border-danger bg-danger-bg text-danger";
            } else if (isSelected) {
              className += "border-primary bg-primary/5";
            } else {
              className += "border-border hover:border-foreground/30";
            }
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick(i)}
                disabled={isRevealed}
                className={className}
              >
                <span className="font-mono text-xs text-muted mr-2">
                  {String.fromCharCode(65 + i)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {isRevealed && (
          <div
            className={`rounded-md border p-3 text-sm ${
              selected === current.correctAnswer
                ? "border-accent/30 bg-success-bg"
                : "border-danger/30 bg-danger-bg"
            }`}
          >
            <div className="flex items-start gap-2">
              {selected === current.correctAnswer ? (
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-4 w-4 text-danger shrink-0 mt-0.5" />
              )}
              <p className="text-muted">{current.explanation}</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-muted">
            Điểm tạm tính: <span className="font-mono">{score} / {total}</span>
          </span>
          <div className="flex gap-2">
            {!isRevealed ? (
              <button
                type="button"
                onClick={checkAnswer}
                disabled={selected === undefined}
                className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Check
              </button>
            ) : isLast ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!answeredAll || submitting}
                className="inline-flex items-center gap-1 rounded-md bg-foreground px-4 py-2 text-sm text-white hover:bg-foreground/85 disabled:opacity-40 transition-colors"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit kết quả"}
              </button>
            ) : (
              <button
                type="button"
                onClick={nextQuestion}
                className="inline-flex items-center gap-1 rounded-md bg-foreground px-4 py-2 text-sm text-white hover:bg-foreground/85 transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
