import { type CaseStudy, caseStudies, site } from "@/content";

type CaseStudyItem = { slug: string; caseStudy?: boolean };

// A case study lives under the section that lists it: /projects/<slug>, /experience/<slug>, /convergent/<slug>.
export const caseStudyHref = (section: string, slug: string) => `${section}/${slug}`;

// The nav item a path belongs to. A case study (/experience/<slug>) belongs to "/experience".
export function isCurrentSection(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// DESIGN.md §5: "chetan gorantla · {section}". Also used as the layout's title template ("%s").
export const pageTitle = (section: string) => `${site.name} · ${section}`;

export function sectionLabel(href: string) {
  return site.nav.find((item) => item.href === href)?.label ?? site.name;
}

const hasCaseStudy = (item: CaseStudyItem) => Boolean(item.caseStudy) && Object.hasOwn(caseStudies, item.slug);

export function caseStudyParams(items: CaseStudyItem[]) {
  return items.filter(hasCaseStudy).map((item) => ({ slug: item.slug }));
}

// Only serves a case study from the section that lists it, and only once that item sets caseStudy: true.
export function getCaseStudy(items: CaseStudyItem[], slug: string): CaseStudy | undefined {
  const item = items.find((i) => i.slug === slug);
  return item && hasCaseStudy(item) ? caseStudies[slug] : undefined;
}
