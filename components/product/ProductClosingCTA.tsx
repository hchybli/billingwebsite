"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { ProductPageContent } from "@/lib/product/types";

type ProductClosingCTAProps = Pick<ProductPageContent, "closingCta">;

export function ProductClosingCTA({ closingCta }: ProductClosingCTAProps) {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Get started" className="cta-band">
      <div className="container-content section-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.h2
            variants={scrollStaggerItem}
            className="text-balance text-heading-sm sm:text-heading lg:text-[2.75rem] lg:leading-[1.1] lg:tracking-[-0.025em]"
          >
            {closingCta.headline}
          </motion.h2>
          <motion.p
            variants={scrollStaggerItem}
            className="mx-auto mt-5 max-w-lg text-body sm:text-body-lg text-[var(--cta-muted)]"
          >
            {closingCta.subhead}
          </motion.p>
          <motion.div
            variants={scrollStaggerItem}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
          >
            <Link href={closingCta.primary.href} className="btn-primary-light">
              {closingCta.primary.label}
            </Link>
            <Link href={closingCta.secondary.href} className="btn-secondary-light">
              {closingCta.secondary.label}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
