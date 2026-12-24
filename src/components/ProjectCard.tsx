import Link from "next/link";
import { type Project, ui } from "@/content";
import { clickableCard, raised, stretchedCardLink } from "@/lib/clickable";
import { ringStyle } from "@/lib/ring";
import { caseStudyHref } from "@/lib/routes";
import { Tag } from "./Tag";

// DESIGN.md §4.5. With a case study, the whole card (thumbnail included) links to it.
export function ProjectCard({ project }: { project: Project }) {
  const href = project.caseStudy ? caseStudyHref("/projects", project.slug) : undefined;

  return (
    <article className={`flex flex-col gap-2.5 ${href ? clickableCard : ""}`}>
      <div aria-hidden="true" className="h-32 rounded-soft border border-rule bg-sand-deep" style={ringStyle(project.ring)} />
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-title font-medium text-ink">
          {href ? (
            <Link href={href} className={stretchedCardLink}>
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <span className="font-mono text-small text-muted">{project.when}</span>
      </div>
      <p className="text-desc text-ink-2">{project.desc}</p>
      <Tag variant="badge">{project.badge}</Tag>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      {(href || project.code) && (
        <div className="flex gap-4 font-mono text-small">
          {href && (
            <Link href={href} tabIndex={-1} className={raised}>
              {ui.caseStudy} <span aria-hidden="true">→</span>
            </Link>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noopener noreferrer" className={raised}>
              {ui.code} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
