import Link from "next/link";
import { type Entry, ui } from "@/content";
import { clickableRow, raised, stretchedRowLink } from "@/lib/clickable";
import { caseStudyHref } from "@/lib/routes";
import { Highlight } from "./Highlight";
import { Tag } from "./Tag";

// DESIGN.md §4.3
// `section` is the page listing the entry; its case study lives under it.
// With a case study, the whole row links to it.
export function EntryRow({ entry, section }: { entry: Entry; section: string }) {
  const href = entry.caseStudy ? caseStudyHref(section, entry.slug) : undefined;

  return (
    <article className={`flex flex-col gap-1.5 border-t border-rule py-5 ${href ? clickableRow : ""}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-title font-medium text-ink">
          {href ? (
            <Link href={href} className={stretchedRowLink}>
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
        </h3>
        <span className="font-mono text-small text-muted">{entry.when}</span>
      </div>
      <span className="text-sub text-muted">{entry.sub}</span>
      <p className="mt-1 text-body text-ink-2">
        <Highlight text={entry.summary} />
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
        <div className="flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {href && (
          <Link href={href} tabIndex={-1} className={`${raised} font-mono text-small`}>
            {ui.caseStudy} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
