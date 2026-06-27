"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { useViewTransitionNames } from "@/hooks/use-view-transition-name";
import type { SolutionsPageContent } from "@/lib/solutions/types";

type SolutionsHeroProps = Pick<SolutionsPageContent, "hero" | "highlightStat">;

export function SolutionsHero({ hero, highlightStat }: SolutionsHeroProps) {
  const { initial, animate } = useHeroMotion();
  const { heroContainer, heroItem, heroVisual } = useMotionSafe();
  const vt = useViewTransitionNames();

  return (
    <section className="relative overflow-hidden pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
      <div className="container-content">
        <div className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
          <motion.div
            initial={initial}
            animate={animate}
            variants={heroContainer}
            className="min-w-0 max-w-xl lg:max-w-none"
          >
            <motion.p
              variants={heroItem}
              className="text-caption font-medium uppercase tracking-[0.1em] text-primary"
            >
              {hero.audienceLabel}
            </motion.p>

            {highlightStat ? (
              <motion.div
                variants={heroItem}
                className="mt-4 inline-flex items-baseline gap-2 rounded-full border border-primary/20 bg-primary-muted/50 px-3.5 py-1.5 sm:mt-5"
              >
                <span className="text-lg font-semibold tabular-nums tracking-tight text-primary">
                  {highlightStat.value}
                </span>
                <span className="text-caption text-foreground-muted">
                  {highlightStat.label}
                </span>
              </motion.div>
            ) : null}

            <motion.h1
              variants={heroItem}
              style={{ viewTransitionName: vt.heroHeading }}
              className="mt-4 text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-foreground min-[480px]:text-[2.75rem] sm:text-display lg:text-[3.25rem] lg:leading-[1.05]"
            >
              {hero.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 max-w-lg text-body sm:text-body-lg text-foreground-muted sm:mt-6"
            >
              {hero.subhead}
            </motion.p>
            <motion.div variants={heroItem} className="mt-8 sm:mt-10">
              <Button variant="primary" href={hero.cta.href}>
                {hero.cta.label}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={initial}
            animate={animate}
            variants={heroVisual}
            style={{ viewTransitionName: vt.heroMedia }}
            className="mockup-shell min-w-0 lg:justify-self-end"
          >
            {hero.demo}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
