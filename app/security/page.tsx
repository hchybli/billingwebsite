import type { Metadata } from "next";

import SecurityView from "@/app/security/security-view";
import { securityPageContent } from "@/lib/platform/security";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: securityPageContent.meta.title,
  description: securityPageContent.meta.description,
  openGraph: {
    title: `${securityPageContent.meta.title} | ${siteConfig.name}`,
    description: securityPageContent.meta.description,
  },
};

export default function SecurityPage() {
  return <SecurityView />;
}
