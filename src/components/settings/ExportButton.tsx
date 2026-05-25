"use client";

import { Download } from "lucide-react";

/**
 * Native browser download via the /api/export route.
 * Using <a download> avoids client-side blob plumbing entirely.
 */
export function ExportButton() {
  return (
    <a
      href="/api/export"
      download
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-4 py-2 text-sm hover:border-foreground/30 transition-colors"
    >
      <Download className="h-4 w-4" />
      Export data (JSON)
    </a>
  );
}
