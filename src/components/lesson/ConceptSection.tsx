"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChevronDown, BookOpen } from "lucide-react";
import { markConceptViewed } from "@/app/lesson/[id]/actions";

export function ConceptSection({
  lessonId,
  conceptMd,
  alreadyViewed,
}: {
  lessonId: string;
  conceptMd: string;
  alreadyViewed: boolean;
}) {
  const [expanded, setExpanded] = useState(true);
  const markedRef = useRef(alreadyViewed);

  // Mark viewed once content is rendered (expanded by default)
  useEffect(() => {
    if (markedRef.current || !expanded) return;
    markedRef.current = true;
    void markConceptViewed(lessonId);
  }, [lessonId, expanded]);

  return (
    <section className="rounded-lg border border-border bg-white">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
        aria-expanded={expanded}
      >
        <span className="inline-flex items-center gap-2 font-medium">
          <BookOpen className="h-4 w-4 text-primary" />
          1. Concept
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="px-5 pb-6 pt-2 border-t border-border">
          <div className="prose-concept">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {conceptMd}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </section>
  );
}
