import type { Metadata } from "next";

import ArRecoveryProductView from "@/app/product/ar-recovery/ar-recovery-view";
import { productPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: productPages.arRecovery.meta.title,
  description: productPages.arRecovery.meta.description,
  openGraph: {
    title: `${productPages.arRecovery.meta.title} | ${siteConfig.name}`,
    description: productPages.arRecovery.meta.description,
  },
};

export default function ArRecoveryProductPage() {
  return <ArRecoveryProductView />;
}
