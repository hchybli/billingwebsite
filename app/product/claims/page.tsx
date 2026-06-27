import type { Metadata } from "next";

import ClaimsProductView from "@/app/product/claims/claims-view";
import { productPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: productPages.claims.meta.title,
  description: productPages.claims.meta.description,
  openGraph: {
    title: `${productPages.claims.meta.title} | ${siteConfig.name}`,
    description: productPages.claims.meta.description,
  },
};

export default function ClaimsProductPage() {
  return <ClaimsProductView />;
}
