import type { Metadata } from "next";

import CareersView from "@/app/careers/careers-view";
import { careersPageContent } from "@/lib/company/careers";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: careersPageContent.meta.title,
  description: careersPageContent.meta.description,
  openGraph: {
    title: `${careersPageContent.meta.title} | ${siteConfig.name}`,
    description: careersPageContent.meta.description,
  },
};

export default function CareersPage() {
  return <CareersView />;
}
