import type { Metadata } from "next";

import PlaygroundView from "@/app/playground/playground-view";
import { playgroundContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: playgroundContent.meta.title,
  description: playgroundContent.meta.description,
  openGraph: {
    title: `${playgroundContent.meta.title} | ${siteConfig.name}`,
    description: playgroundContent.meta.description,
  },
};

export default function PlaygroundPage() {
  return <PlaygroundView />;
}
