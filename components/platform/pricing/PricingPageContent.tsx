"use client";

import { motion } from "framer-motion";

import { LazySavingsCalculator } from "@/lib/lazy-demos";
import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { PricingFAQ } from "@/components/platform/pricing/PricingFAQ";
import { PricingTiers } from "@/components/platform/pricing/PricingTiers";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { pricingPageContent } from "@/lib/platform/pricing";

export function PricingPageContent() {
  const { heroContainer, heroItem } = useMotionSafe();
  const { hero, tiers, faq, closingCta } = pricingPageContent;

  return (
    <>
      <section className="pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="container-content">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.h1
              variants={heroItem}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display"
            >
              {hero.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 text-body sm:text-body-lg text-foreground-muted"
            >
              {hero.subhead}
            </motion.p>
            <motion.p
              variants={heroItem}
              className="mt-4 text-caption text-foreground-subtle"
            >
              {hero.placeholderNote}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section aria-label="Savings calculator" className="section-shell section-padding-compact">
        <div className="container-content">
          <EmbeddedDemo className="mockup-shell mx-auto max-w-4xl">
            <LazySavingsCalculator />
          </EmbeddedDemo>
        </div>
      </section>

      <PricingTiers tiers={[...tiers]} />
      <PricingFAQ items={[...faq]} />
      <ProductClosingCTA closingCta={closingCta} />
    </>
  );
}
