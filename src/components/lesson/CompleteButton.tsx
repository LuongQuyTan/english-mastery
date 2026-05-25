"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Trophy } from "lucide-react";
import { completeLesson } from "@/app/lesson/[id]/actions";

export function CompleteButton({
  lessonId,
  enabled,
  alreadyCompleted,
}: {
  lessonId: string;
  enabled: boolean;
  alreadyCompleted: boolean;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const done = alreadyCompleted || justCompleted;

  const handleComplete = async () => {
    if (!enabled || done) return;
    setSubmitting(true);
    try {
      await completeLesson(lessonId);
      setJustCompleted(true);
      // Small delay so user sees confirmation before navigating
      setTimeout(() => router.push("/"), 800);
    } catch (e) {
      setSubmitting(false);
      const msg = e instanceof Error ? e.message : "Có lỗi xảy ra";
      alert(msg);
    }
  };

  if (done) {
    return (
      <div className="rounded-lg border border-accent/30 bg-success-bg px-5 py-4 flex items-center gap-3 text-accent">
        <Trophy className="h-5 w-5 shrink-0" />
        <div>
          <p className="font-medium">Lesson đã hoàn thành.</p>
          <p className="text-sm text-foreground/70">
            Streak được cộng cho hôm nay. Quay lại Dashboard để xem lesson tiếp theo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-white px-5 py-4 flex items-center justify-between gap-3">
      <div className="text-sm text-muted">
        {enabled ? (
          <span className="text-foreground">
            Cả 3 sections đã xong. Sẵn sàng đóng lesson.
          </span>
        ) : (
          "Hoàn thành cả 3 sections (đặc biệt Produce) để bật nút Complete."
        )}
      </div>
      <button
        type="button"
        onClick={handleComplete}
        disabled={!enabled || submitting}
        className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <CheckCircle2 className="h-4 w-4" />
        {submitting ? "Saving..." : "Complete lesson"}
      </button>
    </div>
  );
}
