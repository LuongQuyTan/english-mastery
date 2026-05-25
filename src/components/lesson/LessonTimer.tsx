"use client";

import { Clock } from "lucide-react";

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Pure display — seconds owned by useLessonTimer hook in LessonShell. */
export function LessonTimer({ seconds }: { seconds: number }) {
  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      <Clock className="h-3.5 w-3.5" />
      {format(seconds)}
    </span>
  );
}
