"use client";

import { SolutionsPageTemplate } from "@/components/solutions/SolutionsPageTemplate";
import { newPracticesSolutionsContent } from "@/lib/solutions/new-practices";

export default function NewPracticesSolutionsView() {
  return <SolutionsPageTemplate content={newPracticesSolutionsContent} />;
}
