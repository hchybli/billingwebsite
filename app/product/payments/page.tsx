import type { Metadata } from "next";

import PaymentsProductView from "@/app/product/payments/payments-view";
import { productPages } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: productPages.payments.meta.title,
  description: productPages.payments.meta.description,
  openGraph: {
    title: `${productPages.payments.meta.title} | ${siteConfig.name}`,
    description: productPages.payments.meta.description,
  },
};

export default function PaymentsProductPage() {
  return <PaymentsProductView />;
}
