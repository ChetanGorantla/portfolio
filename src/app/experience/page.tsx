import type { Metadata } from "next";
import { EntryRow } from "@/components/EntryRow";
import { SectionHeader } from "@/components/SectionHeader";
import { experience } from "@/content";

export const metadata: Metadata = { title: experience.title };

export default function ExperiencePage() {
  return (
    <>
      <SectionHeader title={experience.title} count={experience.entries.length} note={experience.note} />
      {experience.entries.map((entry) => (
        <EntryRow key={entry.slug} entry={entry} section="/experience" />
      ))}
    </>
  );
}
