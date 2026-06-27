"use client";

import { motion } from "framer-motion";

import { PlaygroundDemoCardItem } from "@/components/playground/PlaygroundDemoCard";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { playgroundContent } from "@/lib/content";
import { playgroundDemoCards } from "@/lib/playground";

export function PlaygroundDemoGrid() {
  const { scrollReveal, scrollStaggerContainer, scrollViewport } = useMotionSafe();
  const { explore } = playgroundContent;

  return (
    <section aria-label="Interactive demos" className="section-shell section-padding">
      <div className="container-content">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="text-heading-sm sm:text-heading tracking-[-0.02em]"
        >
          {explore.headline}
        </motion.h2>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mt-10 list-none grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3"
        >
          {playgroundDemoCards.map((card) => (
            <PlaygroundDemoCardItem
              key={card.id}
              card={card}
              openFullLabel={explore.openFullLabel}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
