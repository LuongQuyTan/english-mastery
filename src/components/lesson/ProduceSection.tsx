"use client";

import { useState } from "react";
import { PenLine, Eye, CheckCircle2, AlertCircle, Save } from "lucide-react";
import type { ProduceExercise } from "@/lib/lesson-types";
import { saveSentence } from "@/app/lesson/[id]/actions";

type SavedMap = Record<
  string,
  { userAnswer: string; selfAssessment: "pass" | "improve" }
>;

export function ProduceSection({
  lessonId,
  exercises,
  savedSentences,
  onSaved,
}: {
  lessonId: string;
  exercises: ProduceExercise[];
  savedSentences: Array<{
    exerciseId: string;
    userAnswer: string;
    selfAssessment: "pass" | "improve";
  }>;
  onSaved: (exerciseId: string) => void;
}) {
  const initial: SavedMap = Object.fromEntries(
    savedSentences.map((s) => [
      s.exerciseId,
      { userAnswer: s.userAnswer, selfAssessment: s.selfAssessment },
    ])
  );
  const [saved, setSaved] = useState<SavedMap>(initial);

  return (
    <section className="rounded-lg border border-border bg-white">
      <header className="px-5 py-4 border-b border-border">
        <span className="inline-flex items-center gap-2 font-medium">
          <PenLine className="h-4 w-4 text-primary" />
          3. Produce
        </span>
        <p className="mt-1 text-xs text-muted">
          Viết câu của chính bạn trong context PM/client. Đây là phần quan trọng nhất.
        </p>
      </header>
      <div className="divide-y divide-border">
        {exercises.map((ex, i) => (
          <ProduceItem
            key={ex.id}
            index={i + 1}
            total={exercises.length}
            exercise={ex}
            initial={saved[ex.id]}
            onSaved={(payload) => {
              setSaved((prev) => ({ ...prev, [ex.id]: payload }));
              onSaved(ex.id);
            }}
            lessonId={lessonId}
          />
        ))}
      </div>
    </section>
  );
}

function ProduceItem({
  index,
  total,
  exercise,
  initial,
  onSaved,
  lessonId,
}: {
  index: number;
  total: number;
  exercise: ProduceExercise;
  initial?: { userAnswer: string; selfAssessment: "pass" | "improve" };
  onSaved: (p: { userAnswer: string; selfAssessment: "pass" | "improve" }) => void;
  lessonId: string;
}) {
  const [userAnswer, setUserAnswer] = useState(initial?.userAnswer ?? "");
  const [showSample, setShowSample] = useState(!!initial);
  const [assessment, setAssessment] = useState<"pass" | "improve" | null>(
    initial?.selfAssessment ?? null
  );
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  const canSave = userAnswer.trim().length > 0 && assessment !== null;

  const handleSave = async () => {
    if (!canSave) return;
    setSaving(true);
    try {
      await saveSentence({
        lessonId,
        exerciseId: exercise.id,
        prompt: exercise.prompt,
        userAnswer: userAnswer.trim(),
        sampleAnswer: exercise.sampleAnswer,
        selfAssessment: assessment!,
      });
      onSaved({ userAnswer: userAnswer.trim(), selfAssessment: assessment! });
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 1800);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-5 py-6 space-y-4">
      <div>
        <p className="text-xs text-muted tabular-nums mb-1">
          {index} / {total}
        </p>
        <p className="text-base font-medium leading-relaxed">{exercise.prompt}</p>
      </div>

      <textarea
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Viết câu của bạn ở đây..."
        rows={3}
        className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm leading-relaxed font-serif focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
      />

      {!showSample ? (
        <button
          type="button"
          onClick={() => setShowSample(true)}
          disabled={userAnswer.trim().length === 0}
          className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary-hover disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Eye className="h-4 w-4" />
          Show sample answer
        </button>
      ) : (
        <div className="rounded-md border border-border bg-muted-bg/40 p-4 space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted mb-1">
              Sample answer
            </p>
            <p className="font-serif text-base leading-relaxed">
              {exercise.sampleAnswer}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted mb-1">
              Tiêu chí tự đánh giá
            </p>
            <ul className="space-y-1 text-sm text-foreground/80">
              {exercise.evaluationCriteria.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-muted">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-border space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">
              Câu tôi viết tự đánh giá:
            </p>
            <div className="flex flex-wrap gap-2">
              <AssessButton
                active={assessment === "pass"}
                onClick={() => setAssessment("pass")}
                tone="accent"
                icon={<CheckCircle2 className="h-4 w-4" />}
                label="Đạt"
              />
              <AssessButton
                active={assessment === "improve"}
                onClick={() => setAssessment("improve")}
                tone="warning"
                icon={<AlertCircle className="h-4 w-4" />}
                label="Cần improve"
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              {savedFlash && (
                <span className="text-xs text-accent">Saved ✓</span>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={!canSave || saving}
                className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : initial ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AssessButton({
  active,
  onClick,
  tone,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  tone: "accent" | "warning";
  icon: React.ReactNode;
  label: string;
}) {
  const base =
    "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm transition-colors";
  const colors = active
    ? tone === "accent"
      ? "border-accent bg-success-bg text-accent"
      : "border-warning bg-amber-50 text-warning"
    : "border-border hover:border-foreground/30 text-foreground/70";

  return (
    <button type="button" onClick={onClick} className={`${base} ${colors}`}>
      {icon}
      {label}
    </button>
  );
}
