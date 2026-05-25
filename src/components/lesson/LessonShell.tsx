"use client";

import { useState } from "react";
import type { RecognizeExercise, ProduceExercise } from "@/lib/lesson-types";
import { useLessonTimer } from "@/lib/use-lesson-timer";
import { LessonTimer } from "./LessonTimer";
import { TimeLimitReminder } from "./TimeLimitReminder";
import { ConceptSection } from "./ConceptSection";
import { RecognizeSection } from "./RecognizeSection";
import { ProduceSection } from "./ProduceSection";
import { CompleteButton } from "./CompleteButton";

type LessonData = {
  id: string;
  title: string;
  technicalName: string;
  conceptMd: string;
  estimatedMinutes: number;
  recognizeExercises: RecognizeExercise[];
  produceExercises: ProduceExercise[];
};

type Progress = {
  conceptViewedAt: Date | null;
  recognizeDoneAt: Date | null;
  produceDoneAt: Date | null;
  completedAt: Date | null;
  timeSpentSeconds: number;
};

type SavedSentence = {
  exerciseId: string;
  userAnswer: string;
  selfAssessment: "pass" | "improve";
};

type Props = {
  lesson: LessonData;
  initialProgress: Progress;
  savedSentences: SavedSentence[];
};

export function LessonShell({ lesson, initialProgress, savedSentences }: Props) {
  // Count distinct produce exercises already saved — derive produceDone.
  const initialSavedIds = new Set(savedSentences.map((s) => s.exerciseId));
  const [savedIds, setSavedIds] = useState<Set<string>>(initialSavedIds);

  const produceDone =
    savedIds.size >= lesson.produceExercises.length &&
    lesson.produceExercises.every((p) => savedIds.has(p.id));

  // Single timer source-of-truth — shared by display + reminder.
  const seconds = useLessonTimer({
    lessonId: lesson.id,
    initialSeconds: initialProgress.timeSpentSeconds,
  });

  return (
    <article className="space-y-8">
      {/* Header: title + technical name + estimate + timer */}
      <header className="border-b border-border pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold leading-tight">
          {lesson.title}
        </h1>
        <p className="mt-2 text-xs text-muted">
          tên kỹ thuật:{" "}
          <span className="font-mono">{lesson.technicalName}</span>{" "}
          — không cần nhớ
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
          <span>~{lesson.estimatedMinutes} phút</span>
          <span aria-hidden>·</span>
          <LessonTimer seconds={seconds} />
        </div>
      </header>

      <TimeLimitReminder seconds={seconds} />

      <ConceptSection
        lessonId={lesson.id}
        conceptMd={lesson.conceptMd}
        alreadyViewed={!!initialProgress.conceptViewedAt}
      />

      <RecognizeSection
        lessonId={lesson.id}
        exercises={lesson.recognizeExercises}
        alreadyDone={!!initialProgress.recognizeDoneAt}
      />

      <ProduceSection
        lessonId={lesson.id}
        exercises={lesson.produceExercises}
        savedSentences={savedSentences}
        onSaved={(exerciseId) => {
          setSavedIds((prev) => {
            const next = new Set(prev);
            next.add(exerciseId);
            return next;
          });
        }}
      />

      <CompleteButton
        lessonId={lesson.id}
        enabled={produceDone}
        alreadyCompleted={!!initialProgress.completedAt}
      />
    </article>
  );
}
