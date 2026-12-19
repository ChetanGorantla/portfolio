import type { Metadata } from "next";
import { CommitChart } from "@/components/CommitChart";
import { IndexLine } from "@/components/IndexLine";
import { about, github } from "@/content";
import { getContributions } from "@/lib/github";
import { pageTitle, sectionLabel } from "@/lib/routes";

// The layout's title template only applies to child segments, so the home page sets its title in full.
export const metadata: Metadata = { title: { absolute: pageTitle(sectionLabel("/")) } };

// Rebuild the page (and refresh the contribution chart) at most once a day.
export const revalidate = 86400;

export default async function AboutPage() {
  const contributions = await getContributions(github.username);

  return (
    <>
      <p className="mb-8 max-w-lede font-serif text-lede font-light text-ink">{about.lede}</p>
      {about.index.map((line) => (
        <IndexLine key={line.key} line={line} />
      ))}
      {contributions && <CommitChart data={contributions} />}
    </>
  );
}
