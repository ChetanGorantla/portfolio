import Link from "next/link";
import type { IndexLine as IndexLineData } from "@/content";
import { Highlight } from "./Highlight";

// DESIGN.md §4.7 (home page only)
export function IndexLine({ line }: { line: IndexLineData }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-rule py-4">
      <span className="shrink-0 grow-0 basis-index-key font-mono text-small text-muted">{line.key}</span>
      <span className="shrink grow basis-index-value text-index text-ink">
        <Highlight text={line.value} />
      </span>
      {line.href && line.hrefLabel && (
        <Link href={line.href} className="font-mono text-small">
          {line.hrefLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
