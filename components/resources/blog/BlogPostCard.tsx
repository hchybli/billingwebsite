import Link from "next/link";

import type { BlogPost } from "@/lib/posts";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

type BlogPostCardProps = {
  post: BlogPost;
  featured?: boolean;
};

export function BlogPostCard({ post, featured = false }: BlogPostCardProps) {
  return (
    <article
      className={
        featured
          ? "group grid overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-2"
          : "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        className={`block overflow-hidden ${featured ? "min-h-[14rem] lg:min-h-full" : "aspect-[16/10]"}`}
        tabIndex={-1}
        aria-hidden
      >
        <div
          className={`h-full w-full bg-gradient-to-br transition-transform duration-500 group-hover:scale-[1.02] ${post.imageClass}`}
        />
      </Link>

      <div className={`flex flex-col ${featured ? "p-8 sm:p-10 lg:p-12" : "flex-1 p-6 sm:p-7"}`}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary">
            {post.category}
          </span>
          <span className="text-caption text-foreground-subtle">{post.readTime}</span>
        </div>

        <h2
          className={
            featured
              ? "mt-5 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              : "mt-4 text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          }
        >
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-3 flex-1 text-body-sm leading-relaxed text-foreground-muted sm:text-body">
          {post.excerpt}
        </p>

        <p className="mt-5 text-caption text-foreground-subtle">
          {formatDate(post.publishedAt)}
        </p>
      </div>
    </article>
  );
}

export function BlogFeaturedHero({ post }: { post: BlogPost }) {
  return (
    <section aria-label="Featured post">
      <BlogPostCard post={post} featured />
    </section>
  );
}
