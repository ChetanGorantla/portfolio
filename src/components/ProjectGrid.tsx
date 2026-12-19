"use client";

import { useState } from "react";
import { type Level, type Project, projects, ui } from "@/content";
import { ProjectCard } from "./ProjectCard";

// Level filter above the project grid. Pressing the active level again shows every project.
export function ProjectGrid({ items }: { items: Project[] }) {
  const [level, setLevel] = useState<Level | null>(null);
  const shown = level ? items.filter((project) => project.level === level) : items;

  return (
    <>
      <div role="group" aria-label={ui.levelFilter} className="mb-7 flex flex-wrap gap-2">
        {projects.levels.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={level === option}
            onClick={() => setLevel(level === option ? null : option)}
            className="min-h-10 cursor-pointer rounded-soft border border-rule px-4 font-mono text-small text-ink-2 transition-colors duration-150 hover:border-olive-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive motion-reduce:transition-none aria-pressed:border-highlight aria-pressed:bg-highlight aria-pressed:text-badge-ink"
          >
            {option}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-x-6 gap-y-7">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
