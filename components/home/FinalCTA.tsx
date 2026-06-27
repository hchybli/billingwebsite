"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import { closingCtaContent } from "@/lib/site";

export function FinalCTA() {
  const { scrollReveal, scrollViewport } = useMotionSafe();

  return (
    <section id="demo" aria-label="Get started" className="cta-band">
      <div className="container-content section-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-balance text-heading-sm sm:text-heading lg:text-[2.75rem] lg:leading-[1.1] lg:tracking-[-0.025em]">
            {closingCtaContent.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-body sm:text-body-lg text-[var(--cta-muted)]">
            {closingCtaContent.subhead}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
            <Link
              href={closingCtaContent.primary.href}
              className="btn-primary-light"
            >
              {closingCtaContent.primary.label}
            </Link>
            <Link
              href={closingCtaContent.secondary.href}
              className="btn-secondary-light"
            >
              {closingCtaContent.secondary.label}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
