import type { Metadata } from "next";

import SoloSolutionsView from "@/app/solutions/solo/solo-view";
import { solutionPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: solutionPages.solo.meta.title,
  description: solutionPages.solo.meta.description,
  openGraph: {
    title: `${solutionPages.solo.meta.title} | ${siteConfig.name}`,
    description: solutionPages.solo.meta.description,
  },
};

export default function SoloSolutionsPage() {
  return <SoloSolutionsView />;
}
