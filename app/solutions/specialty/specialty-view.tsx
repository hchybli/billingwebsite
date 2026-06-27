"use client";

import { SolutionsPageTemplate } from "@/components/solutions/SolutionsPageTemplate";
import { specialtySolutionsContent } from "@/lib/solutions/specialty";

export default function SpecialtySolutionsView() {
  return <SolutionsPageTemplate content={specialtySolutionsContent} />;
}
