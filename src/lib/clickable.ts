// Whole-item links (EntryRow, ProjectCard). The title is the real link; its ::after stretches over the item,
// and the item's ::before is a soft sand-deep tint that fades in on hover or keyboard focus (150ms, DESIGN.md §5).
// Both pseudo-elements extend 12px past the content so the tint doesn't hug the text. Square corners: nothing
// but thumbnails, tags and badges is rounded. Links inside the item get `raised` so they stay clickable.

const surface =
  "relative isolate before:absolute before:-z-10 before:transition-colors before:duration-150 motion-reduce:before:transition-none hover:before:bg-sand-deep has-[a:focus-visible]:before:bg-sand-deep";

// Rows keep the tint inside their top divider; cards bleed on every side (into the grid gap).
export const clickableRow = `${surface} before:inset-y-0 before:-inset-x-3`;
export const clickableCard = `${surface} before:-inset-3`;

export const stretchedRowLink = "text-ink hover:no-underline after:absolute after:inset-y-0 after:-inset-x-3";
export const stretchedCardLink = "text-ink hover:no-underline after:absolute after:-inset-3";

export const raised = "relative z-10";
