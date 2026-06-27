"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { LazySavingsCalculator } from "@/lib/lazy-demos";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { playgroundContent } from "@/lib/content";

export function RevenueAnalyzerPageContent() {
  const { scrollReveal, scrollViewport, heroContainer, heroItem } = useMotionSafe();
  const { analyzer } = playgroundContent;

  return (
    <>
      <section className="pb-8 pt-12 sm:pt-16">
        <div className="container-content">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.p
              variants={heroItem}
              className="text-caption font-medium uppercase tracking-[0.1em] text-primary"
            >
              Revenue analyzer
            </motion.p>
            <motion.h1
              variants={heroItem}
              className="mt-4 text-heading-sm sm:text-heading tracking-[-0.02em]"
            >
              {analyzer.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-4 text-body text-foreground-muted sm:text-body-lg"
            >
              {analyzer.subhead}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="mx-auto mt-10 max-w-4xl sm:mt-12"
          >
            <LazySavingsCalculator />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
          >
            <Link href="/contact" className="btn-primary">
              Book a demo
            </Link>
            <Link href="/playground" className="btn-secondary">
              Explore all demos
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
