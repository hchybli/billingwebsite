"use client";

import Link from "next/link";

import { LazySavingsCalculator } from "@/lib/lazy-demos";
import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { conversionTiers } from "@/lib/content";
import { homeInteractiveContent } from "@/lib/home";

export function HomeSavingsSection() {
  const { savingsSection } = homeInteractiveContent;

  return (
    <section
      id="revenue-analyzer"
      aria-label="Savings calculator"
      className="section-shell section-padding scroll-mt-20"
    >
      <div className="container-content">
        <EmbeddedDemo className="mx-auto max-w-2xl text-center" amount={0.5}>
          <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
            {savingsSection.headline}
          </h2>
          <p className="mt-4 text-body text-foreground-muted sm:text-body-lg">
            {savingsSection.subhead}
          </p>
        </EmbeddedDemo>

        <EmbeddedDemo className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <LazySavingsCalculator />
        </EmbeddedDemo>

        <EmbeddedDemo className="mt-8 text-center sm:mt-10" amount={0.5}>
          <Link href={conversionTiers.analyzer.href} className="link-ghost text-body-sm">
            {conversionTiers.analyzer.label} →
          </Link>
        </EmbeddedDemo>
      </div>
    </section>
  );
}
