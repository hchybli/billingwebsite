import type { Metadata } from "next";

import NewPracticesSolutionsView from "@/app/solutions/new-practices/new-practices-view";
import { solutionPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: solutionPages.newPractices.meta.title,
  description: solutionPages.newPractices.meta.description,
  openGraph: {
    title: `${solutionPages.newPractices.meta.title} | ${siteConfig.name}`,
    description: solutionPages.newPractices.meta.description,
  },
};

export default function NewPracticesSolutionsPage() {
  return <NewPracticesSolutionsView />;
}
