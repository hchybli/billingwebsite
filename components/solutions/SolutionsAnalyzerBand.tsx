"use client";

import type { ReactNode } from "react";

import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { LazySavingsCalculator } from "@/lib/lazy-demos";
import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { conversionTiers } from "@/lib/content";

type SolutionsAnalyzerBandProps = {
  demo?: ReactNode;
  /** When true, embed SavingsCalculator instead of a custom demo */
  useCalculator?: boolean;
};

export function SolutionsAnalyzerBand({
  demo,
  useCalculator = false,
}: SolutionsAnalyzerBandProps) {
  const embed = useCalculator ? <LazySavingsCalculator /> : demo;

  return (
    <section aria-label="Interactive preview" className="section-shell section-padding-compact">
      <div className="container-content">
        {embed ? (
          <EmbeddedDemo className="mx-auto max-w-4xl">{embed}</EmbeddedDemo>
        ) : null}

        <EmbeddedDemo
          className={`mx-auto flex justify-center ${embed ? "mt-8 sm:mt-10" : ""}`}
          amount={0.5}
        >
          <ExpandOriginLink href={conversionTiers.analyzer.href} className="btn-primary">
            {conversionTiers.analyzer.label}
          </ExpandOriginLink>
        </EmbeddedDemo>
      </div>
    </section>
  );
}
