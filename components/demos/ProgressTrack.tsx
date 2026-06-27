"use client";

import { motion } from "framer-motion";

import type { ProgressStep } from "@/lib/demos/types";

type ProgressTrackProps = {
  steps: ProgressStep[];
  currentStep: number;
  className?: string;
};

export function ProgressTrack({
  steps,
  currentStep,
  className = "",
}: ProgressTrackProps) {
  const safeCurrent = Math.min(Math.max(currentStep, 0), steps.length - 1);

  return (
    <div className={`w-full ${className}`.trim()} role="list" aria-label="Progress">
      <div className="relative flex items-center justify-between">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-border"
        />
        <motion.div
          aria-hidden
          className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-primary/50"
          initial={false}
          animate={{
            width:
              steps.length <= 1
                ? "100%"
                : `${(safeCurrent / (steps.length - 1)) * 100}%`,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />

        {steps.map((step, index) => {
          const isComplete = index < safeCurrent;
          const isActive = index === safeCurrent;

          return (
            <div
              key={step.id}
              role="listitem"
              className="relative z-[1] flex flex-col items-center gap-2"
            >
              <motion.span
                aria-current={isActive ? "step" : undefined}
                className={`flex h-3 w-3 items-center justify-center rounded-full border ${
                  isComplete || isActive
                    ? "border-primary bg-primary"
                    : "border-border bg-surface"
                }`}
                animate={{
                  scale: isActive ? 1.15 : 1,
                  boxShadow: isActive
                    ? "0 0 0 4px rgba(14, 124, 123, 0.12)"
                    : "0 0 0 0px rgba(14, 124, 123, 0)",
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {isComplete ? (
                  <span className="h-1 w-1 rounded-full bg-primary-foreground" />
                ) : null}
              </motion.span>
              <span
                className={`hidden text-[10px] font-medium uppercase tracking-[0.06em] sm:block ${
                  isActive
                    ? "text-primary"
                    : isComplete
                      ? "text-foreground-muted"
                      : "text-foreground-subtle"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
