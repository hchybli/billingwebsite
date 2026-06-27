"use client";

import { motion } from "framer-motion";

import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { conversionTiers } from "@/lib/content";

type ProductSandboxCTAProps = {
  sandboxHash?: string;
};

export function ProductSandboxCTA({ sandboxHash }: ProductSandboxCTAProps) {
  const { scrollReveal, scrollViewport } = useMotionSafe();
  const href = sandboxHash ? `${conversionTiers.sandbox.href}#${sandboxHash}` : conversionTiers.sandbox.href;

  return (
    <section aria-label="Try in sandbox" className="section-shell section-padding-compact">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-surface px-6 py-8 sm:flex-row sm:px-10 sm:py-10"
        >
          <div className="text-center sm:text-left">
            <p className="text-base font-semibold tracking-tight text-foreground">
              Try it yourself
            </p>
            <p className="mt-1.5 max-w-md text-body-sm text-foreground-muted">
              Open the sandbox — same demos, full size, no signup.
            </p>
          </div>
          <ExpandOriginLink href={href} className="btn-primary shrink-0">
            {conversionTiers.sandbox.label}
          </ExpandOriginLink>
        </motion.div>
      </div>
    </section>
  );
}
