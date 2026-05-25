"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Hourglass, X } from "lucide-react";
import { SOFT_LIMIT_MINUTES, HARD_LIMIT_MINUTES } from "@/lib/constants";

/**
 * Principle 3 — Marathon, không sprint.
 *
 * Two thresholds:
 *  - Soft (30 min): dismissible banner. Suggests stopping.
 *  - Hard (45 min): modal that blocks until user explicitly chooses
 *    "Continue anyway" or "Stop & save progress".
 *
 * Both fire ONCE per page session (dismiss state is local — refresh resets it,
 * which is fine because timer state is server-persisted so total time is
 * accurate even across reloads).
 */
export function TimeLimitReminder({ seconds }: { seconds: number }) {
  const router = useRouter();
  const minutes = Math.floor(seconds / 60);

  const [softDismissed, setSoftDismissed] = useState(false);
  const [hardDismissed, setHardDismissed] = useState(false);
  const [showHard, setShowHard] = useState(false);

  // Trigger hard modal once when crossing the threshold
  useEffect(() => {
    if (minutes >= HARD_LIMIT_MINUTES && !hardDismissed) {
      setShowHard(true);
    }
  }, [minutes, hardDismissed]);

  const showSoft =
    minutes >= SOFT_LIMIT_MINUTES &&
    minutes < HARD_LIMIT_MINUTES &&
    !softDismissed;

  return (
    <>
      {showSoft && (
        <div className="rounded-md border border-warning/40 bg-amber-50 p-3 flex items-start gap-3">
          <Sparkles className="h-4 w-4 text-warning shrink-0 mt-0.5" />
          <div className="flex-1 text-sm">
            <p className="font-medium text-warning">
              Bạn đã học {minutes} phút — sweet spot.
            </p>
            <p className="text-foreground/70 mt-0.5">
              Marathon, không sprint. Cân nhắc dừng ở đây và quay lại mai.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSoftDismissed(true)}
            className="text-warning hover:text-warning/70"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {showHard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          >
            <div className="flex items-start gap-3 mb-4">
              <Hourglass className="h-6 w-6 text-danger shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-semibold">
                  {minutes} phút — đã vượt limit 45 phút.
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Nguyên tắc #3: marathon, không sprint. Học quá lâu trong 1
                  buổi không giúp internalize nhanh hơn — ngược lại còn dễ
                  burnout, mất habit.
                </p>
                <p className="mt-2 text-sm text-muted">
                  Đề xuất: dừng ở đây. Progress đã được lưu, mai quay lại.
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowHard(false);
                  setHardDismissed(true);
                }}
                className="rounded-md border border-border bg-white px-4 py-2 text-sm text-muted hover:text-foreground transition-colors"
              >
                Continue anyway
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowHard(false);
                  setHardDismissed(true);
                  router.push("/");
                }}
                className="rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover transition-colors"
              >
                Stop & save progress
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
