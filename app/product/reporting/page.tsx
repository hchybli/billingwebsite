import type { Metadata } from "next";

import ReportingProductView from "@/app/product/reporting/reporting-view";
import { productPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: productPages.reporting.meta.title,
  description: productPages.reporting.meta.description,
  openGraph: {
    title: `${productPages.reporting.meta.title} | ${siteConfig.name}`,
    description: productPages.reporting.meta.description,
  },
};

export default function ReportingProductPage() {
  return <ReportingProductView />;
}
