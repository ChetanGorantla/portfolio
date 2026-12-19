import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { projects } from "@/content";
import { caseStudyParams, getCaseStudy } from "@/lib/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyParams(projects.items);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy(projects.items, (await params).slug);
  return study ? { title: study.title, description: study.lede } : {};
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const study = getCaseStudy(projects.items, (await params).slug);
  if (!study) notFound();
  return <CaseStudy study={study} back="/projects" />;
}
