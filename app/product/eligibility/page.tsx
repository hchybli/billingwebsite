import type { Metadata } from "next";

import EligibilityProductView from "@/app/product/eligibility/eligibility-view";
import { productPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: productPages.eligibility.meta.title,
  description: productPages.eligibility.meta.description,
  openGraph: {
    title: `${productPages.eligibility.meta.title} | ${siteConfig.name}`,
    description: productPages.eligibility.meta.description,
  },
};

export default function EligibilityProductPage() {
  return <EligibilityProductView />;
}
