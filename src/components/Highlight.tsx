import { Fragment } from "react";

// DESIGN.md §4.4: renders [[text]] from content.ts as the site's only emphasis style.
export function Highlight({ text }: { text: string }) {
  const parts = text.split(/\[\[(.+?)\]\]/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="bg-highlight px-0.75 font-medium text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
