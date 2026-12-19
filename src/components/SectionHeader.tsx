import { Highlight } from "./Highlight";

// DESIGN.md §4.2
export function SectionHeader({ title, count, note }: { title: string; count: number; note: string }) {
  return (
    <>
      <h2 className="font-serif text-section font-light text-ink">
        {title} <span className="font-mono text-nav font-normal text-muted">[{count}]</span>
      </h2>
      <p className="mt-2 mb-5 text-note text-muted">
        <Highlight text={note} />
      </p>
    </>
  );
}
