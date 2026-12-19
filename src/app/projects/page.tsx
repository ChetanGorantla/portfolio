import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/content";

export const metadata: Metadata = { title: projects.title };

export default function ProjectsPage() {
  return (
    <>
      <SectionHeader title={projects.title} count={projects.items.length} note={projects.note} />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-x-6 gap-y-7">
        {projects.items.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
