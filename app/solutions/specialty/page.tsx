import type { Metadata } from "next";

import SpecialtySolutionsView from "@/app/solutions/specialty/specialty-view";
import { solutionPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: solutionPages.specialty.meta.title,
  description: solutionPages.specialty.meta.description,
  openGraph: {
    title: `${solutionPages.specialty.meta.title} | ${siteConfig.name}`,
    description: solutionPages.specialty.meta.description,
  },
};

export default function SpecialtySolutionsPage() {
  return <SpecialtySolutionsView />;
}
