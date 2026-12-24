import Link from "next/link";
import { type CaseStudy as CaseStudyData, ui } from "@/content";
import { ringStyle } from "@/lib/ring";
import { sectionLabel } from "@/lib/routes";
import { Highlight } from "./Highlight";
import { Tag } from "./Tag";

// DESIGN.md §4.8. Shared by /projects/<slug>, /experience/<slug> and /convergent/<slug>;
// `back` is the section the case study belongs to.
export function CaseStudy({ study, back }: { study: CaseStudyData; back: string }) {
  return (
    <article className="flex flex-col gap-6">
      <Link href={back} className="self-start font-mono text-small">
        <span aria-hidden="true">←</span> {sectionLabel(back)}
      </Link>
      <Tag variant="badge">{study.badge}</Tag>
      <h2 className="font-serif text-case-title font-light wrap-break-word text-ink">{study.title}</h2>
      <p className="max-w-case-lede font-serif text-case-lede font-light text-ink-2">{study.lede}</p>
      <div aria-hidden="true" className="h-37.5 rounded-soft border border-rule bg-sand-deep" style={ringStyle(study.ring)} />
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4 border-y border-rule py-4">
        {study.meta.map((item) => (
          <div key={item.key}>
            <dt className="font-mono text-tag text-muted">{item.key}</dt>
            <dd className="mt-1 text-meta text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
      <section>
        <h3 className="mb-2 font-serif text-subhead font-light text-ink">{ui.howItWorks}</h3>
        <ol>
          {study.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4.5 border-t border-rule py-3.5">
              <span aria-hidden="true" className="w-7 flex-none font-mono text-small text-olive">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="text-step font-medium text-ink">{step.title}</div>
                <div className="mt-0.5 text-desc text-ink-2">
                  <Highlight text={step.body} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
      {study.notes?.map((note) => (
        <section key={note.title}>
          <h3 className="mb-2 font-serif text-subhead font-light text-ink">{note.title}</h3>
          <div className="border-t border-rule pt-3.5">
            <p className="max-w-case-lede text-body text-ink-2">
              <Highlight text={note.body} />
            </p>
          </div>
        </section>
      ))}
      {study.links.length > 0 && (
        <div className="flex gap-4 font-mono text-small">
          {study.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
