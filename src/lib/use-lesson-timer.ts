"use client";

import { useEffect, useRef, useState } from "react";
import { flushTimeSpent } from "@/app/lesson/[id]/actions";

const FLUSH_INTERVAL_MS = 15_000;
const TICK_INTERVAL_MS = 1_000;

/**
 * Owns the lesson clock. Call ONCE per page (in LessonShell) so that the
 * timer display and the time-limit reminder both read the same source of
 * truth — avoids two independent tickers drifting.
 *
 * Auto-pauses while the tab is hidden so leaving the page open all night
 * doesn't inflate metrics or trip the 45-min hard limit.
 */
export function useLessonTimer({
  lessonId,
  initialSeconds,
}: {
  lessonId: string;
  initialSeconds: number;
}): number {
  const [seconds, setSeconds] = useState(initialSeconds);
  const lastFlushedRef = useRef(initialSeconds);
  const isVisibleRef = useRef(true);

  // Tick + tab-visibility tracking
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

  // Periodic flush to server (every 15s)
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

  // Best-effort flush on unmount (SPA nav-away)
  useEffect(() => {
    return () => {
      if (seconds > lastFlushedRef.current) {
        void flushTimeSpent(lessonId, seconds);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  return seconds;
}
