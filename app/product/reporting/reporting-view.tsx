"use client";

import { ProductPageTemplate } from "@/components/product/ProductPageTemplate";
import { reportingProductContent } from "@/lib/product/reporting";

export default function ReportingProductView() {
  return <ProductPageTemplate content={reportingProductContent} />;
}
