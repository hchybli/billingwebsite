import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseStudyDetailView from "@/app/case-studies/[slug]/case-study-detail-view";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { siteConfig } from "@/lib/site";

type CaseStudyPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = getCaseStudy(params.slug);

  if (!study) {
    return { title: "Case study not found" };
  }

  return {
    title: study.title,
    description: study.excerpt,
    openGraph: {
      title: `${study.practice} | Case Study | ${siteConfig.name}`,
      description: study.excerpt,
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = getCaseStudy(params.slug);

  if (!study) {
    notFound();
  }

  return <CaseStudyDetailView slug={params.slug} />;
}
