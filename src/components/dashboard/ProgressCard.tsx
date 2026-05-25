type Props = {
  label: string;
  done: number;
  total: number;
  hint?: string;
};

export function ProgressCard({ label, done, total, hint }: Props) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="rounded-lg border border-border bg-white p-5">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm text-muted">{label}</span>
        <span className="text-sm font-mono tabular-nums text-foreground/80">
          {done} / {total}
        </span>
      </div>
      <div className="h-2 rounded-full bg-muted-bg overflow-hidden">
        <div
          className="h-full bg-accent transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      {hint && <p className="mt-2 text-xs text-muted">{hint}</p>}
    </div>
  );
}
