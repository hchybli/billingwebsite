"use client";

import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";
import type { Transition, Variants } from "framer-motion";

import {
  headerBackdropTransition,
  heroContainer,
  heroItem,
  heroVisual,
  mobileMenuItem,
  mobileMenuPanel,
  scrollReveal,
  scrollStaggerContainer,
  scrollStaggerItem,
  scrollViewport,
} from "@/lib/motion";

const noMotion: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 1, y: 0 },
  closed: { opacity: 1, y: 0 },
  open: { opacity: 1, y: 0 },
};

const noMotionContainer: Variants = {
  hidden: {},
  visible: {},
  initial: {},
  animate: {},
};

const noTransition: Transition = { duration: 0 };

function pickVariants(reduced: boolean, variants: Variants): Variants {
  return reduced ? noMotion : variants;
}

export function useMotionSafe() {
  const reduced = useHydratedReducedMotion();

  return {
    reduced,
    scrollReveal: pickVariants(reduced, scrollReveal),
    scrollStaggerContainer: reduced ? noMotionContainer : scrollStaggerContainer,
    scrollStaggerItem: pickVariants(reduced, scrollStaggerItem),
    scrollViewport,
    heroContainer: reduced ? noMotionContainer : heroContainer,
    heroItem: pickVariants(reduced, heroItem),
    heroVisual: pickVariants(reduced, heroVisual),
    mobileMenuPanel: pickVariants(reduced, mobileMenuPanel),
    mobileMenuItem: reduced ? noMotion : mobileMenuItem,
    headerBackdropTransition: reduced ? noTransition : headerBackdropTransition,
  };
}
