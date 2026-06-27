"use client";

import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { PlaygroundAnalyzerSection } from "@/components/playground/PlaygroundAnalyzerSection";
import { PlaygroundDemoGrid } from "@/components/playground/PlaygroundDemoGrid";
import { PlaygroundHero } from "@/components/playground/PlaygroundHero";
import { PlaygroundSandboxBand } from "@/components/playground/PlaygroundSandboxBand";
import { conversionTiers, playgroundContent } from "@/lib/content";

export function PlaygroundPageContent() {
  const { closingCta } = playgroundContent;

  return (
    <>
      <PlaygroundHero />
      <PlaygroundDemoGrid />
      <PlaygroundAnalyzerSection />
      <PlaygroundSandboxBand />
      <ProductClosingCTA
        closingCta={{
          headline: closingCta.headline,
          subhead: closingCta.subhead,
          primary: conversionTiers[closingCta.primaryTier],
          secondary: conversionTiers[closingCta.secondaryTier],
        }}
      />
    </>
  );
}
