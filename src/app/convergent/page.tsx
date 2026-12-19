import type { Metadata } from "next";
import { EntryRow } from "@/components/EntryRow";
import { SectionHeader } from "@/components/SectionHeader";
import { convergent } from "@/content";

export const metadata: Metadata = { title: convergent.title };

export default function ConvergentPage() {
  return (
    <>
      <SectionHeader title={convergent.title} count={convergent.entries.length} note={convergent.note} />
      {convergent.entries.map((entry) => (
        <EntryRow key={entry.slug} entry={entry} section="/convergent" />
      ))}
    </>
  );
}
