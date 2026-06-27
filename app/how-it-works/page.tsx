import type { Metadata } from "next";

import HowItWorksView from "@/app/how-it-works/how-it-works-view";
import { howItWorksPageContent } from "@/lib/platform/integrations";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: howItWorksPageContent.meta.title,
  description: howItWorksPageContent.meta.description,
  openGraph: {
    title: `${howItWorksPageContent.meta.title} | ${siteConfig.name}`,
    description: howItWorksPageContent.meta.description,
  },
};

export default function HowItWorksPage() {
  return <HowItWorksView />;
}
