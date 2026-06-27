"use client";

import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { ProductBenefit } from "@/lib/product/types";

type ProductBenefitsProps = {
  benefits: ProductBenefit[];
};

export function ProductBenefits({ benefits }: ProductBenefitsProps) {
  const { reduced, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section className="section-shell section-padding-compact">
      <div className="container-content">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="grid gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10"
        >
          {benefits.map(({ icon: Icon, title, description }) => (
            <motion.li key={title} variants={scrollStaggerItem}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={scrollViewport}
                variants={{
                hidden: { opacity: 0, y: 12, scale: 0.92 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: reduced ? 0 : 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
              </motion.div>
              <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                {title}
              </h2>
              <p className="mt-2 text-body-sm text-foreground-muted">{description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
