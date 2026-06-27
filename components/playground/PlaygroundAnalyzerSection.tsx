"use client";

import { motion } from "framer-motion";

import { LazySavingsCalculator } from "@/lib/lazy-demos";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { playgroundContent } from "@/lib/content";

export function PlaygroundAnalyzerSection() {
  const { scrollReveal, scrollViewport } = useMotionSafe();
  const { analyzer } = playgroundContent;

  return (
    <section
      id="revenue-analyzer"
      aria-label="Revenue analyzer"
      className="section-shell section-padding scroll-mt-20"
    >
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
            {analyzer.headline}
          </h2>
          <p className="mt-4 text-body text-foreground-muted sm:text-body-lg">
            {analyzer.subhead}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ ...scrollViewport, amount: 0.25 }}
          variants={scrollReveal}
          className="mx-auto mt-10 max-w-4xl sm:mt-12"
        >
          <LazySavingsCalculator />
        </motion.div>
      </div>
    </section>
  );
}
