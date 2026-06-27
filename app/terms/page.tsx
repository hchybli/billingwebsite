import type { Metadata } from "next";

import { LegalPageContent } from "@/components/legal/LegalPageContent";
import { termsPageContent } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: termsPageContent.meta.title,
  description: termsPageContent.meta.description,
  openGraph: {
    title: `${termsPageContent.meta.title} | ${siteConfig.name}`,
    description: termsPageContent.meta.description,
  },
};

export default function TermsPage() {
  return (
    <LegalPageContent
      title={termsPageContent.meta.title}
      lastUpdated={termsPageContent.lastUpdated}
      disclaimer={termsPageContent.disclaimer}
      sections={termsPageContent.sections}
    />
  );
}
