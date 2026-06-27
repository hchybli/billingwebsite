import type { Metadata } from "next";

import CaseStudiesIndexView from "@/app/case-studies/case-studies-index-view";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how dental practices improved collections, reduced denials, and reclaimed staff time with Veridian.",
  openGraph: {
    title: `Case Studies | ${siteConfig.name}`,
    description:
      "See how dental practices improved collections, reduced denials, and reclaimed staff time with Veridian.",
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesIndexView />;
}
