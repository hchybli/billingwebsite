import type { Metadata } from "next";

import AboutView from "@/app/about/about-view";
import { aboutPageContent } from "@/lib/company/about";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: aboutPageContent.meta.title,
  description: aboutPageContent.meta.description,
  openGraph: {
    title: `${aboutPageContent.meta.title} | ${siteConfig.name}`,
    description: aboutPageContent.meta.description,
  },
};

export default function AboutPage() {
  return <AboutView />;
}
