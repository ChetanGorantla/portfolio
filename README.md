# portfolio

Chetan Gorantla's portfolio. Next.js (App Router) + TypeScript + Tailwind CSS v4, deployed on Vercel. Every page is static.

- **Design spec:** `handoff/DESIGN.md` ("sand and olive"). `handoff/reference.html` is the visual target.
- **Copy:** every word lives in `src/content.ts`. Edit that file to update the site. Wrap a key metric in `[[double brackets]]` to highlight it.
- **Tokens:** `src/app/globals.css` (`@theme`). Tailwind's default colors, fonts, type sizes, radii and shadows are reset, so only the spec's tokens exist.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |

Both `dev` and `build` use webpack (`--webpack`). Turbopack ignores `adjustFontFallback: false` on DM Mono, so the arrows (→ ↗ ←), which DM Mono lacks, would come from a sized-up Arial instead of `ui-monospace`.

## Layout

```
src/
  content.ts               all copy
  app/
    layout.tsx             fonts, metadata, Sidebar + <main>
    page.tsx               /            about
    experience/page.tsx    /experience
    convergent/page.tsx    /convergent
    projects/page.tsx      /projects
    projects/[slug]/       /projects/<slug>  case study, one per key in caseStudies
    opengraph-image.tsx    sand card with the name in Fraunces
    icon.svg               logo mark
  components/              Sidebar, SectionHeader, EntryRow, ProjectCard, Tag, Highlight, IndexLine
  lib/                     ring texture style, route helpers
  assets/fraunces-300.ttf  lowercase subset for the OG image
```

## Adding a case study

1. Add an entry to `caseStudies` in `src/content.ts`. The key is the slug.
2. Set `caseStudy: true` on the matching project or entry (same `slug`). It links to `/projects/<slug>`.
