import type { Variants } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: easeOut },
  },
};

export const heroContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const heroItem: Variants = {
  initial: { opacity: 0, y: 22 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export const heroVisual: Variants = {
  initial: { opacity: 0, y: 28 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeOut, delay: 0.28 },
  },
};

export const scrollReveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export const scrollViewport = {
  once: true,
  margin: "-80px" as const,
};

export const scrollStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export const scrollStaggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export const mobileMenuPanel: Variants = {
  closed: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.22, ease: easeOut },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: easeOut },
  },
};

export const mobileMenuItem: Variants = {
  closed: { opacity: 0, y: 8 },
  open: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 + index * 0.04,
      duration: 0.28,
      ease: easeOut,
    },
  }),
};

export const headerBackdrop = {
  rest: {
    backgroundColor: "rgba(250, 250, 248, 0)",
    borderBottomColor: "rgba(232, 232, 228, 0)",
  },
  scrolled: {
    backgroundColor: "rgba(250, 250, 248, 0.82)",
    borderBottomColor: "rgba(232, 232, 228, 0.95)",
  },
};

export const headerBackdropTransition = {
  duration: 0.28,
  ease: easeOut,
};

/** Page route transitions — fast, subtle (Linear-style) */
export const pageTransition = {
  duration: 0.38,
  ease: easeOut,
} as const;

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
} as const;
