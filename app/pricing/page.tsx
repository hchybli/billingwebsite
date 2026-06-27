import type { Metadata } from "next";

import PricingView from "@/app/pricing/pricing-view";
import { pricingPageContent } from "@/lib/platform/pricing";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: pricingPageContent.meta.title,
  description: pricingPageContent.meta.description,
  openGraph: {
    title: `${pricingPageContent.meta.title} | ${siteConfig.name}`,
    description: pricingPageContent.meta.description,
  },
};

export default function PricingPage() {
  return <PricingView />;
}
