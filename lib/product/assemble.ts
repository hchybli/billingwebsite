import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  conversionTiers,
  productPages,
  type ProductContentKey,
  type ProductPageCopy,
} from "@/lib/content";

import type { ProductPageContent } from "./types";

type AssembleProductContentOptions = {
  key: ProductContentKey;
  icons: LucideIcon[];
  heroDemo: ReactNode;
  deepDiveVisuals: ReactNode[];
  sandboxHash: string;
};

function resolveClosingCta(copy: ProductPageCopy["closingCta"]) {
  return {
    headline: copy.headline,
    subhead: copy.subhead,
    primary: conversionTiers[copy.primaryTier],
    secondary: conversionTiers[copy.secondaryTier],
  };
}

export function assembleProductContent({
  key,
  icons,
  heroDemo,
  deepDiveVisuals,
  sandboxHash,
}: AssembleProductContentOptions): ProductPageContent {
  const copy = productPages[key];

  return {
    meta: copy.meta,
    hero: {
      headline: copy.hero.headline,
      subhead: copy.hero.subhead,
      cta: conversionTiers[copy.hero.ctaTier],
      demo: heroDemo,
    },
    highlightStat: copy.highlightStat,
    benefits: copy.benefits.map((benefit, index) => ({
      ...benefit,
      icon: icons[index],
    })),
    deepDives: copy.deepDives.map((section, index) => ({
      ...section,
      visual: deepDiveVisuals[index],
    })),
    workflow: copy.workflow,
    closingCta: resolveClosingCta(copy.closingCta),
    sandboxHash,
  };
}
