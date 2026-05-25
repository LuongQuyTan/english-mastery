"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, AlertTriangle, X } from "lucide-react";
import { resetProgress } from "@/app/settings/actions";

export function ResetButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const canConfirm = confirmText.trim().toLowerCase() === "reset";

  async function handleConfirm() {
    if (!canConfirm) return;
    setSubmitting(true);
    try {
      const counts = await resetProgress();
      alert(
        `Reset xong.\n- ${counts.sentencesDeleted} sentences\n- ${counts.progressDeleted} lesson progress\n- ${counts.dailyDeleted} daily activity\n- ${counts.quizDeleted} quiz results`
      );
      setOpen(false);
      setConfirmText("");
      router.push("/");
      router.refresh();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Reset failed";
      alert(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-md border border-danger/40 bg-white px-4 py-2 text-sm text-danger hover:bg-danger-bg transition-colors"
      >
        <Trash2 className="h-4 w-4" />
        Reset progress
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => !submitting && setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">Reset toàn bộ progress?</h2>
                <p className="mt-1 text-sm text-muted">
                  Hành động này xóa: tất cả câu đã viết, tất cả lesson progress,
                  streak counter, weekly quiz results. <strong>Không thể hoàn tác.</strong>
                </p>
                <p className="mt-2 text-sm text-muted">
                  Lessons (10 lessons đã seed) sẽ vẫn còn.
                </p>
              </div>
              <button
                type="button"
                onClick={() => !submitting && setOpen(false)}
                className="text-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <label className="block text-sm font-medium mb-1">
              Gõ <code className="rounded bg-muted-bg px-1.5 py-0.5 font-mono">reset</code> để xác nhận:
            </label>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              autoFocus
              className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-danger/40 mb-4"
              placeholder="reset"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={submitting}
                className="rounded-md px-4 py-2 text-sm text-muted hover:text-foreground transition-colors"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={!canConfirm || submitting}
                className="inline-flex items-center gap-1 rounded-md bg-danger px-4 py-2 text-sm text-white hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                {submitting ? "Resetting..." : "Reset tất cả"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
