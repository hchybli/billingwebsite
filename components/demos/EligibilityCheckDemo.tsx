"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { DemoFrame } from "@/components/demos/DemoFrame";
import { FakeCursor } from "@/components/demos/FakeCursor";
import { useAutoplay } from "@/hooks/use-autoplay";
import { eligibilityPatient } from "@/lib/demos/data";

const benefitRows = [
  { label: "Preventive", value: "100%" },
  { label: "Basic", value: "80%" },
  { label: "Major", value: "50%" },
  { label: "Deductible met", value: "$200" },
  { label: "Remaining max", value: "$1,840" },
];

function ShimmerBlock({
  className = "",
  reducedMotion = false,
}: {
  className?: string;
  reducedMotion?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-md bg-border/70 ${className}`.trim()}
    >
      {!reducedMotion ? (
        <motion.div
          className="h-full min-h-[2.25rem] w-full bg-gradient-to-r from-transparent via-surface/80 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ) : null}
    </div>
  );
}

export function EligibilityCheckDemo() {
  const autoplay = useAutoplay({ stepCount: 5, interval: 2200 });
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [cursor, setCursor] = useState({ x: 24, y: 120, visible: false });

  const isLoading = autoplay.step === 2 || autoplay.step === 3;
  const showBenefits = autoplay.step >= 4;
  const showCursor = autoplay.step >= 1 && autoplay.step <= 2;
  const isClicking = autoplay.step === 2;

  useLayoutEffect(() => {
    if (!containerRef.current || !buttonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = buttonRef.current.getBoundingClientRect();

    if (autoplay.step === 0) {
      setCursor((prev) => ({ ...prev, visible: false }));
      return;
    }

    setCursor({
      x: button.left - container.left + 12,
      y: button.top - container.top + 6,
      visible: showCursor,
    });
  }, [autoplay.step, showCursor]);

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Eligibility"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div ref={containerRef} className="@container relative p-5 sm:p-6">
        <div className="grid gap-5 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="min-w-0 rounded-xl border border-border bg-background p-4">
            <p className="text-sm font-medium text-foreground">
              {eligibilityPatient.name}
            </p>
            <p className="mt-0.5 text-caption text-foreground-subtle">
              {eligibilityPatient.plan}
            </p>
            <p className="mt-3 text-caption text-foreground-subtle">
              Member ID · {eligibilityPatient.memberId}
            </p>

            <button
              ref={buttonRef}
              type="button"
              tabIndex={-1}
              aria-hidden
              className={`mt-5 w-full rounded-button px-4 py-2.5 text-sm font-medium transition-colors ${
                isLoading
                  ? "bg-primary/80 text-primary-foreground"
                  : showBenefits
                    ? "bg-primary-muted text-primary"
                    : "bg-primary text-primary-foreground"
              }`}
            >
              {isLoading
                ? "Verifying…"
                : showBenefits
                  ? "Verified"
                  : "Verify eligibility"}
            </button>
          </div>

          <div className="min-w-0 rounded-xl border border-border p-4">
            <p className="text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
              Benefit details
            </p>

            <div className="mt-4 space-y-3">
              {isLoading
                ? Array.from({ length: 5 }).map((_, index) => (
                    <ShimmerBlock
                      key={index}
                      className="h-9"
                      reducedMotion={autoplay.reducedMotion}
                    />
                  ))
                : null}

              <AnimatePresence>
                {showBenefits
                  ? benefitRows.map((row, index) => (
                      <motion.div
                        key={row.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.06,
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2.5"
                      >
                        <span className="min-w-0 text-sm text-foreground-muted">
                          {row.label}
                        </span>
                        <span className="shrink-0 text-right text-sm font-medium tabular-nums text-foreground">
                          {row.value}
                        </span>
                      </motion.div>
                    ))
                  : null}
              </AnimatePresence>

              {!isLoading && !showBenefits ? (
                <p className="py-8 text-center text-sm text-foreground-subtle">
                  Run a verification to view coverage.
                </p>
              ) : null}
            </div>

            <AnimatePresence>
              {showBenefits ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Active coverage confirmed
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        <FakeCursor
          visible={cursor.visible}
          x={cursor.x}
          y={cursor.y}
          clicking={isClicking}
        />
      </div>
    </DemoFrame>
  );
}
