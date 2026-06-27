"use client";

import { SolutionsPageTemplate } from "@/components/solutions/SolutionsPageTemplate";
import { soloSolutionsContent } from "@/lib/solutions/solo";

export default function SoloSolutionsView() {
  return <SolutionsPageTemplate content={soloSolutionsContent} />;
}
