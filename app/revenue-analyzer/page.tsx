import type { Metadata } from "next";

import RevenueAnalyzerView from "@/app/revenue-analyzer/revenue-analyzer-view";
import { playgroundContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Revenue analyzer",
  description: playgroundContent.analyzer.subhead,
  openGraph: {
    title: `Revenue analyzer | ${siteConfig.name}`,
    description: playgroundContent.analyzer.subhead,
  },
};

export default function RevenueAnalyzerPage() {
  return <RevenueAnalyzerView />;
}
