"use client";

import { motion } from "framer-motion";

import { AnimatedNumber } from "@/components/demos/AnimatedNumber";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { useAutoplay } from "@/hooks/use-autoplay";
import {
  arAgingFinal,
  arAgingByStep,
  revenueBars,
  revenueCollectedByStep,
} from "@/lib/demos/data";

export function RevenueDashboardDemo() {
  const autoplay = useAutoplay({ stepCount: 4, interval: 2800 });
  const collected = revenueCollectedByStep[autoplay.step] ?? revenueCollectedByStep[3];
  const barScale = [0.55, 0.72, 0.88, 1][autoplay.step] ?? 1;
  const aging = autoplay.step >= 3 ? arAgingFinal : arAgingByStep;

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Revenue"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-body-sm text-foreground-muted">Collected this month</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              $<AnimatedNumber value={collected} />
            </p>
          </div>
          <motion.span
            animate={{ opacity: autoplay.step >= 2 ? 1 : 0.4 }}
            className="rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary"
          >
            +{12 + autoplay.step * 2}.4% vs last month
          </motion.span>
        </div>

        <div className="rounded-xl border border-border bg-background p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">Collections trend</p>
            <p className="text-caption text-foreground-subtle">Last 6 months</p>
          </div>

          <div className="flex h-32 items-end justify-between gap-1.5 sm:gap-2">
            {revenueBars.map((bar, index) => (
              <div
                key={bar.label}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <motion.div
                  className="w-full max-w-[2rem] rounded-md bg-primary"
                  initial={false}
                  animate={{
                    height: `${bar.value * barScale}%`,
                    opacity: autoplay.step >= 1 ? 1 : 0.35,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <span className="mt-2 text-[10px] text-foreground-subtle">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">AR aging</p>
            <p className="text-caption text-foreground-subtle">By bucket</p>
          </div>

          <div className="mt-4 space-y-3">
            {aging.map((row, index) => (
              <div key={row.label}>
                <div className="mb-1 flex justify-between text-caption text-foreground-subtle">
                  <span>{row.label}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full rounded-full bg-primary/70"
                    initial={false}
                    animate={{
                      width: autoplay.step >= 1 ? row.width : "0%",
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
