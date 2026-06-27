"use client";

import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { SolutionsPageContent } from "@/lib/solutions/types";

type SolutionsChallengesProps = Pick<SolutionsPageContent, "challenges">;

export function SolutionsChallenges({ challenges }: SolutionsChallengesProps) {
  const { reduced, scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section className="section-shell section-padding-compact">
      <div className="container-content max-w-3xl lg:max-w-none">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="text-heading-sm sm:text-heading tracking-[-0.02em]"
        >
          {challenges.headline}
        </motion.h2>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mt-8 list-none space-y-4 sm:mt-10 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-5 lg:space-y-0"
        >
          {challenges.items.map((item) => (
            <motion.li
              key={item}
              variants={scrollStaggerItem}
              className="flex gap-3 text-body text-foreground-muted sm:text-body-lg"
            >
              <motion.span
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
                variants={{
                  hidden: { opacity: 0, scale: 0.5 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: {
                      duration: reduced ? 0 : 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
