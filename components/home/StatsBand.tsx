"use client";

import { motion } from "framer-motion";

import { useHydrated } from "@/hooks/use-hydrated";
import { statsContent } from "@/lib/home";
import { useMotionSafe } from "@/hooks/use-motion-safe";

export function StatsBand() {
  const mounted = useHydrated();
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  const list = (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-12">
      {statsContent.map((stat) => (
        <li key={stat.label}>
          <p className="text-[1.75rem] font-semibold tracking-tight text-foreground min-[480px]:text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-none">
            {stat.value}
          </p>
          <p className="mt-2 text-sm text-foreground-muted">{stat.label}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Key statistics" className="section-shell section-padding-compact">
      <div className="container-content">
        {mounted ? (
          <motion.ul
            initial={false}
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-12"
          >
            {statsContent.map((stat) => (
              <motion.li key={stat.label} variants={scrollStaggerItem}>
                <p className="text-[1.75rem] font-semibold tracking-tight text-foreground min-[480px]:text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-foreground-muted">{stat.label}</p>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          list
        )}
        <p className="mt-8 text-center text-caption text-foreground-subtle">
          Illustrative metrics shown for design purposes.
        </p>
      </div>
    </section>
  );
}
