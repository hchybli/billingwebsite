"use client";

import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";

import { useHydrated } from "@/hooks/use-hydrated";
import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";

type DemoFrameProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  accent?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export const DemoFrame = forwardRef<HTMLDivElement, DemoFrameProps>(function DemoFrame(
  {
    children,
    title = "Veridian",
    subtitle,
    className = "",
    accent = true,
    onMouseEnter,
    onMouseLeave,
  },
  ref
) {
  const mounted = useHydrated();
  const reducedMotion = useHydratedReducedMotion();

  const frameClassName = `relative overflow-hidden rounded-2xl border bg-surface shadow-[0_28px_56px_-28px_rgba(26,26,26,0.14),0_0_0_1px_rgba(26,26,26,0.04)] ${
    accent ? "border-primary/20" : "border-border"
  }`;

  const chrome = (
    <>
      <div className="flex items-center gap-3 border-b border-border bg-background/70 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
        </div>

        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-caption font-medium text-foreground-muted">
            {title}
            {subtitle ? (
              <span className="text-foreground-subtle"> · {subtitle}</span>
            ) : null}
          </p>
        </div>

        <div className="hidden w-[52px] sm:block" aria-hidden />
      </div>

      <div className="relative min-h-[12rem] bg-surface">{children}</div>
    </>
  );

  return (
    <div
      ref={ref}
      className={`mockup-shell relative w-full ${className}`.trim()}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-[1.25rem] bg-gradient-to-br from-primary/[0.08] via-transparent to-transparent blur-xl sm:-inset-4"
      />

      {mounted ? (
        <motion.div
          initial={false}
          animate={reducedMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={frameClassName}
        >
          {chrome}
        </motion.div>
      ) : (
        <div className={frameClassName}>{chrome}</div>
      )}
    </div>
  );
});
