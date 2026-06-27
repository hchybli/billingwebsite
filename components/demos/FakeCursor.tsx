"use client";

import { motion, useReducedMotion } from "framer-motion";

export type CursorPoint = {
  x: number;
  y: number;
};

type FakeCursorProps = {
  visible?: boolean;
  x: number;
  y: number;
  clicking?: boolean;
  className?: string;
};

export function FakeCursor({
  visible = true,
  x,
  y,
  clicking = false,
  className = "",
}: FakeCursorProps) {
  const reducedMotion = useReducedMotion() ?? false;

  if (!visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute left-0 top-0 z-50 ${className}`.trim()}
      initial={false}
      animate={{
        x,
        y,
        scale: clicking ? 0.88 : 1,
      }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              x: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.12, ease: "easeOut" },
            }
      }
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="drop-shadow-[0_2px_6px_rgba(26,26,26,0.18)]"
      >
        <path
          d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-5.03 3.58 7.59c.18.38.7.29.79-.14l2.7-12.2a.5.5 0 0 0-.62-.59L5.5 3.21Z"
          fill="#1A1A1A"
          stroke="#FAFAF8"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>

      {clicking ? (
        <motion.span
          className="absolute left-2 top-2 h-6 w-6 rounded-full border-2 border-primary/40"
          initial={{ opacity: 0.6, scale: 0.4 }}
          animate={{ opacity: 0, scale: 1.4 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}
        />
      ) : null}
    </motion.div>
  );
}
