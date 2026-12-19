# Portfolio design spec: "sand and olive"

This is the source of truth for the visual design. `reference.html` is a working, dependency-free implementation of this spec. Open it in a browser and match it. `content.ts` holds every word on the site.

**The one rule:** the site is built from **three components** (Sidebar, EntryRow, ProjectCard) plus three small helpers (SectionHeader, Highlight, Tag). Do not invent new card styles, colors, shadows, gradients, icons or animations. If something new is needed, compose it from these parts. Consistency is the point of the design.

---

## 1. Stack and structure

- Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.
- Fonts via `next/font/google`: **Fraunces** (300, 400; opsz axis), **DM Sans** (400, 500), **DM Mono** (400, 500).
- Static site; no CMS, no database. All copy is imported from `content.ts`.

### Routes

| Route | Content |
|---|---|
| `/` | About: lede + index list |
| `/experience` | Industry internships (EntryRow × 2) |
| `/convergent` | Texas Convergent roles (EntryRow × 3) |
| `/projects` | ProjectCard grid |
| `/projects/[slug]` | Case study (only `ontology` for now) |

All routes share one layout: **Sidebar on the left, page content on the right.** Navigation between sections must be real links (`next/link`), not client-side tabs, so every section has a shareable URL and the back button works. The sidebar marks the current route (on a case study page, "projects" is current).

Each page should fit in one desktop screen (~900 px tall) where possible. That is a design goal: recruiters should not have to scroll.

---

## 2. Design tokens

### Color

| Token | Hex | Use |
|---|---|---|
| `sand` | `#ECE5D5` | Page background |
| `sand-deep` | `#E3DAC5` | Thumbnail fill |
| `ink` | `#26261C` | Headings, primary text |
| `ink-2` | `#45453A` | Body text |
| `muted` | `#5F5F4F` | Dates, subtitles, labels, inactive nav |
| `rule` | `#D3CAB5` | 1 px dividers, tag borders, thumbnail borders |
| `olive` | `#56663A` | Links, active nav dot, logo mark, step numbers |
| `olive-soft` | `#9AA57C` | Ring lines in thumbnails only |
| `highlight` | `#DCE0C9` | Metric highlight and badge background |
| `badge-ink` | `#3E4A26` | Badge text |

No other colors. No dark mode for now. All text pairs above pass WCAG AA (4.5:1) on `sand`.

### Type

| Role | Font | Weight | Size / line-height | Notes |
|---|---|---|---|---|
| Name (sidebar h1) | Fraunces | 300 | 52 / 1.02 | letter-spacing −0.01em, breaks onto two lines |
| About lede | Fraunces | 300 | 30 / 1.35 | max-width 640 px |
| Section title (h2) | Fraunces | 300 | 32 | followed by count `[n]` in DM Mono 15, `muted` |
| Case study title | Fraunces | 300 | 48 / 1.05 | |
| Case study lede | Fraunces | 300 | 22 / 1.45 | `ink-2` |
| Sub-heading (h3, case study) | Fraunces | 300 | 26 | |
| Entry / card title | DM Sans | 500 | 18 | |
| Body / summary | DM Sans | 400 | 15.5 / 1.6 | `ink-2` |
| Card description | DM Sans | 400 | 14.5 / 1.55 | `ink-2` |
| Subtitle / role line | DM Sans | 400 | 14 | `muted` |
| Nav items | DM Mono | 400 | 15 | |
| Dates, labels, links | DM Mono | 400 | 13 | |
| Tags, badges | DM Mono | 400 | 12 | |

**All copy is lowercase**, including names and company names. That is deliberate. Keep it lowercase in `content.ts` rather than using CSS `text-transform`, so it stays correct when copied or read by screen readers.

### Spacing and shape

- Page container: max-width 1200 px, centered, horizontal padding `clamp(22px, 4vw, 48px)`.
- Sidebar ↔ content gap: 72 px. Content column max-width 780 px.
- Top padding: `clamp(32px, 5vw, 56px)`.
- Corner radius: **14 px** for thumbnails, tags and badges. Nothing else is rounded.
- Dividers: 1 px solid `rule`, on the **top** edge of each row.
- No shadows. No gradients except the ring texture (§4.5).

---

## 3. Layout

```
┌───────────────────────────────────────────────────────────────┐
│  [mark]                 │  section title [n]                  │
│  chetan                 │  note line                          │
│  gorantla               │  ─────────────────────────────────  │
│                         │  EntryRow / ProjectCard …           │
│  intro paragraph        │                                     │
│  ● about                │                                     │
│  ○ experience           │                                     │
│  ○ texas convergent     │                                     │
│  ○ projects             │                                     │
│  github ↗ linkedin ↗    │                                     │
│  email ↗                │                                     │
└───────────────────────────────────────────────────────────────┘
   280–340 px                 flexible, ≤ 780 px
```

- Flex row with `flex-wrap: wrap`. Sidebar `flex: 1 1 280px; max-width: 340px`. Main `flex: 999 1 520px; min-width: 0`.
- **Below ~900 px** the main column wraps under the sidebar. On phones the sidebar stacks on top, full width. Do not make the sidebar sticky or `100vh`.

---

## 4. Components

### 4.1 Sidebar
1. **Logo mark:** 44×44 SVG, two concentric quarter-arcs and a dot, stroke `olive` 1.5 px (exact SVG in `reference.html`).
2. **Name (h1):** "chetan" / "gorantla" on two lines.
3. **Intro paragraph:** DM Sans 16 / 1.6, `ink-2`.
4. **Nav:** vertical list, 2 px gap, each item ≥ 40 px tall. Each item has an 8 px circle with a 1.5 px `olive` border, filled `olive` when current and transparent otherwise. Current label is `ink`; others are `muted`. Use `aria-current="page"`.
5. **External links:** github ↗, linkedin ↗, email ↗ in DM Mono 14, `olive`, no underline.

Vertical gap between groups: 26 px. **No résumé link.**

### 4.2 SectionHeader
`<h2>` title + `[count]`, then a one-line note (DM Sans 15 / 1.5, `muted`, 8 px above, 20–24 px below). The note may contain a `[[highlight]]`.

### 4.3 EntryRow (experience and convergent)
Padding 20 px 0, top border `rule`, internal gap 6 px.
1. **Line 1:** title (DM Sans 500 18, `ink`) on the left, date (DM Mono 13, `muted`) on the right, baseline-aligned. Wraps on narrow screens.
2. **Line 2:** subtitle (DM Sans 14, `muted`).
3. **Summary:** DM Sans 15.5 / 1.6, `ink-2`, with one or two **Highlights**.
4. **Footer:** Tags on the left; "case study →" (DM Mono 13, `olive`) on the right, **only if** `caseStudy: true`.

### 4.4 Highlight
The key metric inside a sentence: `font-weight: 500; color: ink; background: highlight; padding: 0 3px;`. No border radius. Rendered from `[[text]]` in `content.ts`. This is the only emphasis style on the site. No other bold, italic or colored text.

### 4.5 ProjectCard
Grid: `repeat(auto-fill, minmax(210px, 1fr))`, gap 28 px row / 24 px column. Card is a flex column with a 10 px gap.
1. **Thumbnail:** 128 px tall, radius 14, 1 px `rule` border, background
   `repeating-radial-gradient(circle at {ring.pos}, #9AA57C 0 1px, transparent 1px {ring.gap}px), #E3DAC5`.
   Each project varies only `pos` and `gap`, so the cards feel like a set. Replace the texture with a real screenshot later only if **every** card gets one.
2. **Title row:** name (DM Sans 500 18) left, date (DM Mono 13, `muted`) right.
3. **Description:** DM Sans 14.5 / 1.55, `ink-2`.
4. **Badge:** DM Mono 12, `badge-ink` on `highlight`, radius 14, padding 3 px 10 px. Hackathon results live here.
5. **Tags.**
6. **Links:** "case study →" (if it exists) and "code ↗", DM Mono 13, `olive`.

The whole thumbnail links to the case study when one exists.

### 4.6 Tag
DM Mono 12, `ink-2`, 1 px `rule` border, radius 14, padding 3 px 10 px, 6 px gap between tags.

### 4.7 About index line (home page only)
Rows with a top border `rule` and 16 px vertical padding. Key (DM Mono 13, `muted`, 120 px fixed width), value (DM Sans 16 / 1.5, `ink`), and an optional "label →" link (DM Mono 13, `olive`) on the right. Wraps on narrow screens.

### 4.8 Case study page
In order, with a 24 px gap: "← projects" link, Badge, title, lede, wide ring thumbnail (150 px tall), meta strip (`<dl>` grid of key/value pairs between two `rule` lines), "how it works" (numbered rows: `01` in DM Mono `olive` + title DM Sans 500 16 + body), then links.

---

## 5. Interaction and accessibility

- Links: no underline by default; on hover, underline with 1 px offset 3 px. Focus: visible 2 px `olive` outline, offset 2 px. Never remove focus styles.
- No entrance animations, parallax or scroll effects. A ≤150 ms color transition on hover is the only motion. Respect `prefers-reduced-motion`.
- Semantic HTML: `<nav>`, `<main>`, `<article>` per entry/card, `<h1>` name, `<h2>` section, `<h3>` items. Ring thumbnails are decorative (`aria-hidden`, or the link gets an `aria-label`).
- Touch targets ≥ 40 px for nav items.
- Metadata: page `<title>` = "chetan gorantla · {section}", plus a meta description and an Open Graph image (a sand card with the name in Fraunces is enough).

## 6. Do not

- Add a résumé link or PDF.
- Add new colors, shadows, gradients, emoji or icon sets.
- Make entries look different from each other (no featured or oversized cards).
- Turn sections back into client-side tabs.
- Hardcode copy in components.

## 7. Open items for Chetan

- Case study "my role" (`[what you owned]`) and confirm the four "how it works" steps.
- Case studies for other entries (set `caseStudy: true` when written).
- The other two hackathon wins: add them to `projects.items` with a badge.
