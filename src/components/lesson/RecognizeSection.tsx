"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Target, ChevronRight } from "lucide-react";
import type { RecognizeExercise } from "@/lib/lesson-types";
import { markRecognizeDone } from "@/app/lesson/[id]/actions";

type Status = "pending" | "answered";

export function RecognizeSection({
  lessonId,
  exercises,
  alreadyDone,
}: {
  lessonId: string;
  exercises: RecognizeExercise[];
  alreadyDone: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>("pending");
  const [doneMarked, setDoneMarked] = useState(alreadyDone);

  const current = exercises[index];
  const total = exercises.length;
  const isLast = index === total - 1;
  const correct = selected === current.correctAnswer;

  const handleCheck = () => {
    if (selected === null) return;
    setStatus("answered");
  };

  const handleNext = async () => {
    if (isLast) {
      if (!doneMarked) {
        setDoneMarked(true);
        try {
          await markRecognizeDone(lessonId);
        } catch {
          // non-fatal — user can re-visit later
        }
      }
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setStatus("pending");
  };

  return (
    <section className="rounded-lg border border-border bg-white">
      <header className="flex items-center justify-between px-5 py-4 border-b border-border">
        <span className="inline-flex items-center gap-2 font-medium">
          <Target className="h-4 w-4 text-primary" />
          2. Recognize
        </span>
        <span className="text-xs text-muted tabular-nums">
          Câu {index + 1} / {total}
          {doneMarked && (
            <span className="ml-2 text-accent">✓ done</span>
          )}
        </span>
      </header>

      <div className="px-5 py-6 space-y-4">
        <p className="text-base font-medium leading-relaxed">
          {current.question}
        </p>

        <div className="space-y-2">
          {current.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === current.correctAnswer;
            const showResult = status === "answered";

            let className =
              "w-full rounded-md border px-4 py-2.5 text-left text-sm transition-colors ";
            if (showResult && isCorrect) {
              className += "border-accent bg-success-bg text-accent";
            } else if (showResult && isSelected && !isCorrect) {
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
                onClick={() => status === "pending" && setSelected(i)}
                disabled={status === "answered"}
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

        {status === "answered" && (
          <div
            className={`rounded-md border p-3 text-sm ${
              correct
                ? "border-accent/30 bg-success-bg"
                : "border-danger/30 bg-danger-bg"
            }`}
          >
            <div className="flex items-start gap-2">
              {correct ? (
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-4 w-4 text-danger shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-medium mb-1">
                  {correct ? "Đúng rồi." : "Chưa đúng."}
                </p>
                <p className="text-muted">{current.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          {status === "pending" ? (
            <button
              type="button"
              onClick={handleCheck}
              disabled={selected === null}
              className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Check
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 rounded-md bg-foreground px-4 py-2 text-sm text-white hover:bg-foreground/85 transition-colors"
            >
              {isLast ? "Xong phần này" : "Next"}
              {!isLast && <ChevronRight className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
