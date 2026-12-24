"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, ui } from "@/content";
import { isCurrentSection } from "@/lib/routes";

// DESIGN.md §4.1
export function Sidebar() {
  const pathname = usePathname();
  const [first, ...rest] = site.name.split(" ");

  return (
    <aside className="flex max-w-sidebar shrink grow basis-sidebar-min flex-col gap-6.5 pt-page-top pb-6">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" className="text-olive">
        <path d="M4 40A36 36 0 0 1 40 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 40A24 24 0 0 1 40 16" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="3" fill="currentColor" />
      </svg>

      <h1 className="font-serif text-name font-light text-ink">
        {first}
        <br />
        {rest.join(" ")}
      </h1>

      <p className="text-intro text-ink-2">{site.intro}</p>

      <nav aria-label={ui.navLabel} className="flex flex-col gap-0.5">
        {site.nav.map((item) => {
          const current = isCurrentSection(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="flex min-h-10 items-center gap-2.5 font-mono text-nav text-muted before:box-content before:size-2 before:rounded-full before:border-[1.5px] before:border-olive before:content-[''] aria-[current=page]:text-ink aria-[current=page]:before:bg-olive"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-wrap gap-x-4.5 gap-y-1.5 font-mono text-sub">
        {site.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </aside>
  );
}
