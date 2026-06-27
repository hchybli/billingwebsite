import type { Metadata } from "next";

import IntegrationsView from "@/app/integrations/integrations-view";
import { integrationsPageContent } from "@/lib/platform/integrations";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: integrationsPageContent.meta.title,
  description: integrationsPageContent.meta.description,
  openGraph: {
    title: `${integrationsPageContent.meta.title} | ${siteConfig.name}`,
    description: integrationsPageContent.meta.description,
  },
};

export default function IntegrationsPage() {
  return <IntegrationsView />;
}
