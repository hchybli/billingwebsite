import type { Metadata } from "next";

import BlogIndexView from "@/app/blog/blog-index-view";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on dental billing, collections, and practice operations from the Veridian team.",
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description:
      "Insights on dental billing, collections, and practice operations from the Veridian team.",
  },
};

export default function BlogPage() {
  return <BlogIndexView />;
}
