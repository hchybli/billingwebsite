"use client";

import { SolutionsPageTemplate } from "@/components/solutions/SolutionsPageTemplate";
import { groupsSolutionsContent } from "@/lib/solutions/groups";

export default function GroupsSolutionsView() {
  return <SolutionsPageTemplate content={groupsSolutionsContent} />;
}
