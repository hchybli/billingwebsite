"use client";

import { ProductBenefits } from "@/components/product/ProductBenefits";
import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { ProductDeepDives } from "@/components/product/ProductDeepDives";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductSandboxCTA } from "@/components/product/ProductSandboxCTA";
import { ProductWorkflow } from "@/components/product/ProductWorkflow";
import type { ProductPageContent } from "@/lib/product/types";

type ProductPageTemplateProps = {
  content: ProductPageContent;
};

export function ProductPageTemplate({ content }: ProductPageTemplateProps) {
  return (
    <>
      <ProductHero hero={content.hero} highlightStat={content.highlightStat} />
      <ProductBenefits benefits={content.benefits} />
      <ProductDeepDives sections={content.deepDives} />
      <ProductWorkflow workflow={content.workflow} />
      <ProductSandboxCTA sandboxHash={content.sandboxHash} />
      <ProductClosingCTA closingCta={content.closingCta} />
    </>
  );
}
