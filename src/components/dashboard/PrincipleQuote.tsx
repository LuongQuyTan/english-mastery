import { Quote } from "lucide-react";
import { PRINCIPLES } from "@/lib/constants";
import { principleIndexForDay } from "@/lib/streak";

export function PrincipleQuote() {
  const idx = principleIndexForDay();
  const quote = PRINCIPLES[idx];

  return (
    <aside className="rounded-lg border border-border bg-muted-bg/40 p-5">
      <div className="flex items-start gap-3">
        <Quote className="h-5 w-5 text-muted shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-foreground/80 italic leading-relaxed">
            {quote}
          </p>
          <p className="mt-2 text-xs text-muted">
            Nguyên tắc #{idx + 1} / 3 — rotates daily.
          </p>
        </div>
      </div>
    </aside>
  );
}
