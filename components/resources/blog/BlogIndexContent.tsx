"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import {
  ARRecoveryDemo,
  ClaimScrubberDemo,
  EligibilityCheckDemo,
  PaymentRequestDemo,
} from "@/components/demos";
import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { BlogFeaturedHero, BlogPostCard } from "@/components/resources/blog/BlogPostCard";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { type BlogDemoId, blogPosts, getBlogPost, getFeaturedPost, getRelatedPosts } from "@/lib/posts";

const blogDemoComponents: Record<BlogDemoId, ReactNode> = {
  "claim-scrubber": <ClaimScrubberDemo />,
  "eligibility-check": <EligibilityCheckDemo />,
  "payment-request": <PaymentRequestDemo />,
  "ar-recovery": <ARRecoveryDemo />,
};

export function BlogIndexContent() {
  const { heroContainer, heroItem, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();
  const featured = getFeaturedPost();
  const gridPosts = blogPosts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <section className="pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="container-content">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="max-w-2xl"
          >
            <motion.h1
              variants={heroItem}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display"
            >
              Blog
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 text-body sm:text-body-lg text-foreground-muted"
            >
              Insights on dental billing, collections, and practice operations — from the
              Veridian team.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section-shell section-padding-compact">
        <div className="container-content">
          <BlogFeaturedHero post={featured} />
        </div>
      </section>

      <section aria-label="All posts" className="section-shell section-padding">
        <div className="container-content">
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {gridPosts.map((post) => (
              <motion.li key={post.slug} variants={scrollStaggerItem}>
                <BlogPostCard post={post} />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}

type BlogPostContentProps = {
  slug: string;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogPostContent({ slug }: BlogPostContentProps) {
  const { scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();
  const post = getBlogPost(slug);

  if (!post) return null;

  const related = getRelatedPosts(slug, 2);

  return (
    <>
      <article className="pb-section-sm pt-12 sm:pt-16 lg:pb-section lg:pt-20">
        <div className="container-content">
          <div
            className={`mb-10 aspect-[21/9] max-w-4xl overflow-hidden rounded-2xl bg-gradient-to-br sm:mb-12 ${post.imageClass}`}
            aria-hidden
          />

          <header className="mx-auto max-w-[680px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary">
                {post.category}
              </span>
              <span className="text-caption text-foreground-subtle">
                {post.readTime}
              </span>
            </div>
            <h1 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem]">
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-4 border-b border-border pb-8">
              <div
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-muted text-sm font-semibold text-primary"
              >
                {post.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{post.author.name}</p>
                <p className="text-caption text-foreground-muted">
                  {post.author.role} · {formatDate(post.publishedAt)}
                </p>
              </div>
            </div>
          </header>

          <div className="prose-blog mx-auto max-w-[680px]">
            {post.content.map((block) =>
              block.type === "h2" ? (
                <h2 key={block.text}>{block.text}</h2>
              ) : (
                <p key={block.text.slice(0, 48)}>{block.text}</p>
              )
            )}
          </div>

          {post.demoId ? (
            <EmbeddedDemo className="mockup-shell mx-auto mt-12 max-w-4xl sm:mt-16">
              {blogDemoComponents[post.demoId]}
            </EmbeddedDemo>
          ) : null}
        </div>
      </article>

      {related.length > 0 ? (
        <section aria-label="Related posts" className="section-shell section-padding">
          <div className="container-content">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              variants={scrollReveal}
              className="text-heading-sm sm:text-heading tracking-[-0.02em]"
            >
              Related posts
            </motion.h2>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              variants={scrollStaggerContainer}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10"
            >
              {related.map((item) => (
                <motion.li key={item.slug} variants={scrollStaggerItem}>
                  <BlogPostCard post={item} />
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
