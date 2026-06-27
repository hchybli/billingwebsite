import type { Metadata } from "next";

import ContactView from "@/app/contact/contact-view";
import { contactPageContent } from "@/lib/company/contact";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: contactPageContent.meta.title,
  description: contactPageContent.meta.description,
  openGraph: {
    title: `${contactPageContent.meta.title} | ${siteConfig.name}`,
    description: contactPageContent.meta.description,
  },
};

export default function ContactPage() {
  return <ContactView />;
}
