export type ContributionDay = { date: string; count: number; level: number };
export type Contributions = { days: ContributionDay[]; total: number };

const DAY = 24 * 60 * 60 * 1000;
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

// Reads the public contribution calendar (the same one shown on a github profile; no token needed).
// Returns null if github is unreachable or its markup changes, so the page still builds without the chart.
export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();

    // Each day cell has an id; its count lives in a <tool-tip for="<id>">: "3 contributions on ..." / "No contributions on ...".
    const counts = new Map<string, number>();
    for (const [, id, n] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/g)) {
      counts.set(id, n === "No" ? 0 : Number(n.replaceAll(",", "")));
    }

    const days: ContributionDay[] = [];
    for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]*"[^>]*>/g)) {
      const date = attr(tag, "data-date");
      const id = attr(tag, "id");
      const level = Number(attr(tag, "data-level"));
      if (!date || !id || !(level >= 0 && level <= 4)) continue;
      days.push({ date, level, count: counts.get(id) ?? 0 });
    }
    days.sort((a, b) => a.date.localeCompare(b.date));

    // Sanity check: a year of consecutive days.
    const span = days.length && (Date.parse(days.at(-1)!.date) - Date.parse(days[0].date)) / DAY + 1;
    if (days.length < 300 || span !== days.length) throw new Error(`unexpected calendar (${days.length} days)`);

    return { days, total: days.reduce((sum, day) => sum + day.count, 0) };
  } catch (error) {
    console.warn(`[github] contribution chart skipped: ${error instanceof Error ? error.message : error}`);
    return null;
  }
}

// "2026-04-12" -> "apr 12, 2026"
export function formatDay(date: string) {
  return new Date(`${date}T00:00:00Z`)
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    .toLowerCase();
}
