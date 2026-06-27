import type { ReactNode } from "react";

import {
  conversionTiers,
  solutionPages,
  type SolutionsContentKey,
  type SolutionsPageCopy,
} from "@/lib/content";

import type { SolutionsPageContent } from "./types";

type AssembleSolutionsContentOptions = {
  key: SolutionsContentKey;
  heroDemo: ReactNode;
  howWeSolveVisuals: ReactNode[];
  analyzerBand?: SolutionsPageContent["analyzerBand"];
};

function resolveClosingCta(copy: SolutionsPageCopy["closingCta"]) {
  return {
    headline: copy.headline,
    subhead: copy.subhead,
    primary: conversionTiers[copy.primaryTier],
    secondary: conversionTiers[copy.secondaryTier],
  };
}

export function assembleSolutionsContent({
  key,
  heroDemo,
  howWeSolveVisuals,
  analyzerBand,
}: AssembleSolutionsContentOptions): SolutionsPageContent {
  const copy = solutionPages[key];

  return {
    meta: copy.meta,
    hero: {
      audienceLabel: copy.hero.audienceLabel,
      headline: copy.hero.headline,
      subhead: copy.hero.subhead,
      cta: conversionTiers[copy.hero.ctaTier],
      demo: heroDemo,
    },
    highlightStat: copy.highlightStat,
    challenges: copy.challenges,
    howWeSolve: {
      headline: copy.howWeSolve.headline,
      subhead: copy.howWeSolve.subhead,
      sections: copy.howWeSolve.sections.map((section, index) => ({
        ...section,
        visual: howWeSolveVisuals[index],
      })),
    },
    testimonial: copy.testimonial,
    closingCta: resolveClosingCta(copy.closingCta),
    analyzerBand,
  };
}
