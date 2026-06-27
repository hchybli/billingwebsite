"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { playgroundContent } from "@/lib/content";

export function PlaygroundHero() {
  const { initial, animate } = useHeroMotion();
  const { heroContainer, heroItem } = useMotionSafe();
  const { hero } = playgroundContent;

  return (
    <section className="relative overflow-hidden pb-10 pt-12 sm:pb-12 sm:pt-16 lg:pt-20">
      <div className="container-content">
        <motion.div
          initial={initial}
          animate={animate}
          variants={heroContainer}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h1
            variants={heroItem}
            className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display lg:text-[3.25rem]"
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            variants={heroItem}
            className="mx-auto mt-5 max-w-xl text-body sm:text-body-lg text-foreground-muted"
          >
            {hero.subhead}
          </motion.p>
          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
          >
            <ExpandOriginLink href="/sandbox" className="btn-primary">
              {hero.sandboxCta}
            </ExpandOriginLink>
            <Link href="#revenue-analyzer" className="btn-secondary">
              {hero.analyzerCta}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
