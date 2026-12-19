import type { CSSProperties } from "react";

export type Ring = { pos: string; gap: number };

// DESIGN.md §4.5: the ring texture. Each thumbnail varies only pos and gap.
// The sand-deep fill comes from the bg-sand-deep class on the element.
export function ringStyle({ pos, gap }: Ring): CSSProperties {
  return {
    backgroundImage: `repeating-radial-gradient(circle at ${pos}, var(--color-olive-soft) 0 1px, transparent 1px ${gap}px)`,
  };
}
