import { Flame } from "lucide-react";

export function StreakCard({ streak }: { streak: number }) {
  const label =
    streak === 0
      ? "Bắt đầu streak hôm nay."
      : streak === 1
      ? "ngày đầu tiên."
      : "ngày liên tiếp.";

  return (
    <div className="rounded-lg border border-border bg-white p-5">
      <div className="flex items-center gap-2 text-sm text-muted mb-2">
        <Flame className="h-4 w-4 text-amber-500" />
        Streak
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold tabular-nums">{streak}</span>
        <span className="text-sm text-muted">{label}</span>
      </div>
    </div>
  );
}
