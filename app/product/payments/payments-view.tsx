"use client";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { paymentsProductContent } from "@/lib/product/payments";

export default function PaymentsProductView() {
  return <ProductPageTemplate content={paymentsProductContent} />;
}
