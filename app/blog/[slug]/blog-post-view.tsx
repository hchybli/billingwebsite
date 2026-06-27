"use client";

import { BlogPostContent } from "@/components/resources/blog/BlogIndexContent";

type BlogPostViewProps = {
  slug: string;
};

export default function BlogPostView({ slug }: BlogPostViewProps) {
  return <BlogPostContent slug={slug} />;
}
