"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTransition, useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";

type Props = {
  lessonOptions: Array<{ id: string; label: string }>;
};

export function SentencesFilter({ lessonOptions }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const qFromUrl = searchParams.get("q") ?? "";
  const lessonFromUrl = searchParams.get("lesson") ?? "";
  const statusFromUrl = searchParams.get("status") ?? "";

  // Local controlled state for search input — debounced before URL update.
  const [query, setQuery] = useState(qFromUrl);
  const firstRender = useRef(true);

  // Debounce query → URL
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const handle = setTimeout(() => {
      pushParams({ q: query });
    }, 300);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  function pushParams(updates: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value && value.length > 0) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    const next = params.toString();
    startTransition(() => {
      router.push(next ? `${pathname}?${next}` : pathname);
    });
  }

  const anyFilter = qFromUrl || lessonFromUrl || statusFromUrl;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prompt hoặc câu đã viết..."
          className="w-full rounded-md border border-border bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>

      <select
        value={lessonFromUrl}
        onChange={(e) => pushParams({ lesson: e.target.value })}
        className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
      >
        <option value="">All lessons</option>
        {lessonOptions.map((l) => (
          <option key={l.id} value={l.id}>
            {l.label}
          </option>
        ))}
      </select>

      <select
        value={statusFromUrl}
        onChange={(e) => pushParams({ status: e.target.value })}
        className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
      >
        <option value="">All status</option>
        <option value="pass">Đạt</option>
        <option value="improve">Cần improve</option>
      </select>

      {anyFilter && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            startTransition(() => router.push(pathname));
          }}
          className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-sm text-muted hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </button>
      )}

      {pending && (
        <span className="text-xs text-muted">Updating...</span>
      )}
    </div>
  );
}
