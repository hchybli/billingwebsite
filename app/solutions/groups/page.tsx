import type { Metadata } from "next";

import GroupsSolutionsView from "@/app/solutions/groups/groups-view";
import { solutionPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: solutionPages.groups.meta.title,
  description: solutionPages.groups.meta.description,
  openGraph: {
    title: `${solutionPages.groups.meta.title} | ${siteConfig.name}`,
    description: solutionPages.groups.meta.description,
  },
};

export default function GroupsSolutionsPage() {
  return <GroupsSolutionsView />;
}
