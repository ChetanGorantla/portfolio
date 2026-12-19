import { github } from "@/content";
import { type Contributions, formatDay } from "@/lib/github";

// Five levels, darkest = most, built only from existing tokens.
const fills = ["fill-sand-deep", "fill-olive-soft", "fill-olive", "fill-badge-ink", "fill-ink"];
const CELL = 8;
const GAP = 3;
const PITCH = CELL + GAP;

// GitHub-style contribution calendar: one column per week, Sunday at the top. Square cells (nothing else is rounded).
export function CommitChart({ data }: { data: Contributions }) {
  const offset = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + data.days.length) / 7);
  const width = weeks * PITCH - GAP;
  const height = 7 * PITCH - GAP;

  return (
    <div className="mt-8">
      {/* Scales to the column width so both edges line up with the index rows above. */}
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="block h-auto w-full">
        {data.days.map((day, i) => {
          const n = offset + i;
          return (
            <rect key={day.date} x={Math.floor(n / 7) * PITCH} y={(n % 7) * PITCH} width={CELL} height={CELL} className={fills[day.level]}>
              <title>{github.day(day.count, formatDay(day.date))}</title>
            </rect>
          );
        })}
      </svg>
      <p className="mt-3 font-mono text-small text-muted">
        {github.total(data.total)} {github.period}
      </p>
    </div>
  );
}
