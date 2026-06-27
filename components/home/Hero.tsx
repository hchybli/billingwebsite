"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { HeroDashboard } from "@/components/home/HeroDashboard";
import { LiveRecoveryTicker } from "@/components/home/LiveRecoveryTicker";
import { Button } from "@/components/ui/Button";
import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { useViewTransitionNames } from "@/hooks/use-view-transition-name";
import { conversionTiers } from "@/lib/content";
import { heroContent } from "@/lib/hero";
import { headerActions } from "@/lib/site";

export function Hero() {
  const { initial, animate } = useHeroMotion();
  const { heroContainer, heroItem, heroVisual } = useMotionSafe();
  const vt = useViewTransitionNames();

  return (
    <section className="relative overflow-hidden pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
      <div className="container-content">
        <div className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <motion.div
            initial={initial}
            animate={animate}
            variants={heroContainer}
            className="min-w-0 max-w-xl lg:max-w-none"
          >
            <motion.h1
              variants={heroItem}
              style={{ viewTransitionName: vt.heroHeading }}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground min-[480px]:text-[2.75rem] sm:text-display lg:text-display-lg"
            >
              {heroContent.headline}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-5 max-w-lg text-body sm:text-body-lg text-foreground-muted sm:mt-6"
            >
              {heroContent.subhead}
            </motion.p>

            <motion.div variants={heroItem}>
              <LiveRecoveryTicker />
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
            >
              <Button variant="primary" href={headerActions.cta.href}>
                {headerActions.cta.label}
              </Button>
              <ExpandOriginLink href={conversionTiers.sandbox.href} className="btn-secondary">
                {conversionTiers.sandbox.label}
              </ExpandOriginLink>
              <Link
                href={heroContent.secondaryLink.href}
                className="group link-ghost w-full text-body-sm sm:w-auto"
              >
                {heroContent.secondaryLink.label}
                <span
                  aria-hidden
                  className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={initial}
            animate={animate}
            variants={heroVisual}
            style={{ viewTransitionName: vt.heroMedia }}
            className="mockup-shell min-w-0 lg:justify-self-end"
          >
            <HeroDashboard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
