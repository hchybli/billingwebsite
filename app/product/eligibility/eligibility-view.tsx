"use client";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { eligibilityProductContent } from "@/lib/product/eligibility";

export default function EligibilityProductView() {
  return <ProductPageTemplate content={eligibilityProductContent} />;
}
