"use client";

import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";
import { flushTimeSpent } from "@/app/lesson/[id]/actions";

const FLUSH_INTERVAL_MS = 15_000; // persist every 15s
const TICK_INTERVAL_MS = 1_000;

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * Tracks time spent on the lesson page and flushes to the server periodically.
 * Pauses while the tab is hidden so leaving the tab open all night doesn't
 * inflate the streak counter or trip the 30/45-min reminders later.
 */
export function LessonTimer({
  lessonId,
  initialSeconds,
}: {
  lessonId: string;
  initialSeconds: number;
}) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const lastFlushedRef = useRef(initialSeconds);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    isVisibleRef.current = document.visibilityState === "visible";

    const onVisChange = () => {
      isVisibleRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisChange);

    const tick = setInterval(() => {
      if (isVisibleRef.current) {
        setSeconds((s) => s + 1);
      }
    }, TICK_INTERVAL_MS);

    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  // Periodic flush
  useEffect(() => {
    const flush = setInterval(() => {
      const current = seconds;
      if (current > lastFlushedRef.current) {
        lastFlushedRef.current = current;
        void flushTimeSpent(lessonId, current);
      }
    }, FLUSH_INTERVAL_MS);
    return () => clearInterval(flush);
  }, [lessonId, seconds]);

  // Best-effort flush on unmount (e.g. SPA nav away)
  useEffect(() => {
    return () => {
      if (seconds > lastFlushedRef.current) {
        void flushTimeSpent(lessonId, seconds);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      <Clock className="h-3.5 w-3.5" />
      {format(seconds)}
    </span>
  );
}
