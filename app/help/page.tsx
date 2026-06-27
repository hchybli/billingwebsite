import type { Metadata } from "next";

import HelpView from "@/app/help/help-view";
import { helpPageContent } from "@/lib/help";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: helpPageContent.meta.title,
  description: helpPageContent.meta.description,
  openGraph: {
    title: `${helpPageContent.meta.title} | ${siteConfig.name}`,
    description: helpPageContent.meta.description,
  },
};

export default function HelpPage() {
  return <HelpView />;
}
