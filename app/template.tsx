"use client";

import { motion, useReducedMotion } from "framer-motion";

import { pageTransition, pageTransitionVariants } from "@/lib/motion";

type TemplateProps = {
  children: React.ReactNode;
};

let hasCompletedInitialLoad = false;

export default function Template({ children }: TemplateProps) {
  const reduced = useReducedMotion() ?? false;
  const skipEnter = !hasCompletedInitialLoad;
  hasCompletedInitialLoad = true;

  if (reduced) {
    return children;
  }

  return (
    <motion.div
      initial={skipEnter ? false : pageTransitionVariants.initial}
      animate={pageTransitionVariants.animate}
      transition={pageTransition}
      className="min-h-0"
    >
      {children}
    </motion.div>
  );
}
