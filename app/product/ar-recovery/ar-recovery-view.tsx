"use client";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { arRecoveryProductContent } from "@/lib/product/ar-recovery";

export default function ArRecoveryProductView() {
  return <ProductPageTemplate content={arRecoveryProductContent} />;
}
