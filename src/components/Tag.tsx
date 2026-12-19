// DESIGN.md §4.6 (tag) and §4.5.4 (badge): same shape, the badge is filled instead of outlined.
const styles = {
  tag: "border border-rule text-ink-2",
  badge: "self-start bg-highlight text-badge-ink",
};

export function Tag({ children, variant = "tag" }: { children: string; variant?: keyof typeof styles }) {
  return <span className={`rounded-soft px-2.5 py-0.75 font-mono text-tag ${styles[variant]}`}>{children}</span>;
}
