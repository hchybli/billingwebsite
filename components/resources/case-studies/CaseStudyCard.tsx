import Link from "next/link";

import type { CaseStudy } from "@/lib/case-studies";

type CaseStudyCardProps = {
  study: CaseStudy;
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <p className="text-[1.75rem] font-semibold tracking-tight text-primary sm:text-3xl">
        {study.headlineStat}
      </p>
      <p className="mt-1 text-sm font-medium text-foreground-muted">
        {study.headlineStatLabel}
      </p>

      <h2 className="mt-6 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        <Link
          href={`/case-studies/${study.slug}`}
          className="transition-colors group-hover:text-primary"
        >
          {study.practice}
        </Link>
      </h2>
      <p className="mt-1.5 text-caption text-foreground-subtle">{study.segment}</p>
      <p className="mt-4 flex-1 text-body-sm leading-relaxed text-foreground-muted sm:text-body">
        {study.excerpt}
      </p>

      <Link
        href={`/case-studies/${study.slug}`}
        className="mt-6 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary-hover"
      >
        Read case study →
      </Link>
    </article>
  );
}
