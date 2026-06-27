import type { Metadata } from "next";

import { LegalPageContent } from "@/components/legal/LegalPageContent";
import { privacyPageContent } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: privacyPageContent.meta.title,
  description: privacyPageContent.meta.description,
  openGraph: {
    title: `${privacyPageContent.meta.title} | ${siteConfig.name}`,
    description: privacyPageContent.meta.description,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageContent
      title={privacyPageContent.meta.title}
      lastUpdated={privacyPageContent.lastUpdated}
      disclaimer={privacyPageContent.disclaimer}
      sections={privacyPageContent.sections}
    />
  );
}
