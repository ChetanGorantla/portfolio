import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/content";

export const metadata: Metadata = { title: projects.title };

export default function ProjectsPage() {
  return (
    <>
      <SectionHeader title={projects.title} count={projects.items.length} note={projects.note} />
      <ProjectGrid items={projects.items} />
    </>
  );
}
