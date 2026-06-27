"use client";

import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { SolutionsAnalyzerBand } from "@/components/solutions/SolutionsAnalyzerBand";
import { SolutionsChallenges } from "@/components/solutions/SolutionsChallenges";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsHowWeSolve } from "@/components/solutions/SolutionsHowWeSolve";
import { SolutionsTestimonial } from "@/components/solutions/SolutionsTestimonial";
import type { SolutionsPageContent } from "@/lib/solutions/types";

type SolutionsPageTemplateProps = {
  content: SolutionsPageContent;
};

export function SolutionsPageTemplate({ content }: SolutionsPageTemplateProps) {
  return (
    <>
      <SolutionsHero hero={content.hero} highlightStat={content.highlightStat} />
      <SolutionsChallenges challenges={content.challenges} />
      <SolutionsHowWeSolve howWeSolve={content.howWeSolve} />
      <SolutionsTestimonial testimonial={content.testimonial} />
      {content.analyzerBand ? (
        <SolutionsAnalyzerBand
          demo={content.analyzerBand.demo}
          useCalculator={content.analyzerBand.useCalculator}
        />
      ) : null}
      <ProductClosingCTA closingCta={content.closingCta} />
    </>
  );
}
