"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { useHydrated } from "@/hooks/use-hydrated";
import { useMotionSafe } from "@/hooks/use-motion-safe";

type EmbeddedDemoProps = {
  children: ReactNode;
  className?: string;
  /** Lower threshold for tall demos in scroll sections */
  amount?: number;
};

export function EmbeddedDemo({
  children,
  className = "",
  amount = 0.25,
}: EmbeddedDemoProps) {
  const mounted = useHydrated();
  const { reduced, scrollReveal, scrollViewport } = useMotionSafe();

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={false}
      whileInView="visible"
      viewport={{ ...scrollViewport, amount }}
      variants={{
        hidden: scrollReveal.hidden,
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduced ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
