"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { PricingTier } from "@/lib/platform/types";

type PricingTiersProps = {
  tiers: PricingTier[];
};

export function PricingTiers({ tiers }: PricingTiersProps) {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Pricing plans" className="section-shell section-padding-compact">
      <div className="container-content">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="grid gap-6 lg:grid-cols-3 lg:gap-5 xl:gap-6"
        >
          {tiers.map((tier) => (
            <motion.li key={tier.id} variants={scrollStaggerItem} className="min-w-0">
              <PricingTierCard tier={tier} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function PricingTierCard({ tier }: { tier: PricingTier }) {
  const isRecommended = tier.recommended === true;

  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-6 sm:p-8 ${
        isRecommended
          ? "border-primary/30 bg-surface shadow-[0_24px_48px_-28px_rgba(14,124,123,0.18)]"
          : "border-border bg-surface"
      }`}
    >
      {isRecommended ? (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-caption font-medium text-primary-foreground">
          Recommended
        </span>
      ) : null}

      <div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {tier.name}
        </h2>
        <p className="mt-2 text-body-sm text-foreground-muted">{tier.description}</p>
      </div>

      <div className="mt-6 border-t border-border pt-6">
        <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {tier.price}
        </p>
        <p className="mt-1 text-caption text-foreground-subtle">{tier.priceNote}</p>
      </div>

      <ul className="mt-8 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-body-sm text-foreground-muted">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              strokeWidth={2}
              aria-hidden
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          variant={isRecommended ? "primary" : "secondary"}
          href={tier.cta.href}
          className="w-full"
        >
          {tier.cta.label}
        </Button>
      </div>
    </article>
  );
}
