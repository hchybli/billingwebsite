"use client";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { claimsProductContent } from "@/lib/product/claims";

export default function ClaimsProductView() {
  return <ProductPageTemplate content={claimsProductContent} />;
}
