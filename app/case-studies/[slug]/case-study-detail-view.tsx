"use client";

import { CaseStudyDetailContent } from "@/components/resources/case-studies/CaseStudiesContent";

type CaseStudyDetailViewProps = {
  slug: string;
};

export default function CaseStudyDetailView({ slug }: CaseStudyDetailViewProps) {
  return <CaseStudyDetailContent slug={slug} />;
}
