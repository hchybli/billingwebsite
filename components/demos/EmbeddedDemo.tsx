"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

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
  const { reduced, scrollReveal, scrollViewport } = useMotionSafe();

  return (
    <motion.div
      initial="hidden"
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
