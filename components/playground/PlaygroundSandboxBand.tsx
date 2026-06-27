"use client";

import { motion } from "framer-motion";

import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { playgroundContent } from "@/lib/content";

export function PlaygroundSandboxBand() {
  const { scrollReveal, scrollViewport } = useMotionSafe();
  const { sandboxBand } = playgroundContent;

  return (
    <section aria-label="Launch sandbox" className="cta-band">
      <div className="container-content section-padding-compact sm:section-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-balance text-heading-sm sm:text-heading lg:text-[2.5rem] lg:leading-[1.1]">
            {sandboxBand.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-body text-[var(--cta-muted)] sm:mt-5">
            {sandboxBand.subhead}
          </p>
          <div className="mt-8 sm:mt-10">
            <ExpandOriginLink href="/sandbox" className="btn-primary-light">
              {sandboxBand.cta}
            </ExpandOriginLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
