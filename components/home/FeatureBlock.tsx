"use client";

import { motion } from "framer-motion";

import { ClaimsStatusMockup } from "@/components/home/mockups/ClaimsStatusMockup";
import { EligibilityMockup } from "@/components/home/mockups/EligibilityMockup";
import { ReportingMockup } from "@/components/home/mockups/ReportingMockup";
import { RevenueChartMockup } from "@/components/home/mockups/RevenueChartMockup";
import type { Feature, FeatureVisualId } from "@/lib/features";
import { useMotionSafe } from "@/hooks/use-motion-safe";

const featureVisuals: Record<FeatureVisualId, () => JSX.Element> = {
  claims: ClaimsStatusMockup,
  payments: RevenueChartMockup,
  eligibility: EligibilityMockup,
  reporting: ReportingMockup,
};

type FeatureBlockProps = {
  feature: Feature;
};

export function FeatureBlock({ feature }: FeatureBlockProps) {
  const { reduced, scrollReveal, scrollViewport } = useMotionSafe();
  const Visual = featureVisuals[feature.visualId];

  return (
    <article
      id={feature.id}
      className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        variants={scrollReveal}
        className={`mockup-shell min-w-0 ${feature.reversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <Visual />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        variants={{
          hidden: scrollReveal.hidden,
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: reduced ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: reduced ? 0 : 0.08,
            },
          },
        }}
        className={`min-w-0 max-w-lg ${feature.reversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <h3 className="text-balance text-heading-sm sm:text-heading lg:text-heading-lg tracking-[-0.02em]">
          {feature.headline}
        </h3>
        <p className="mt-4 text-body sm:text-body-lg text-foreground-muted sm:mt-5">
          {feature.body}
        </p>
      </motion.div>
    </article>
  );
}
