"use client";

import { AnimatePresence, motion } from "framer-motion";

import { AnimatedNumber } from "@/components/demos/AnimatedNumber";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { useAutoplay } from "@/hooks/use-autoplay";
import { arRecoveryBuckets, arRecoveryByStep } from "@/lib/demos/data";

function formatCurrency(value: number) {
  return value.toLocaleString("en-US");
}

export function ARRecoveryDemo() {
  const autoplay = useAutoplay({
    stepCount: arRecoveryByStep.length,
    interval: 2400,
  });

  const snapshot = arRecoveryByStep[autoplay.step] ?? arRecoveryByStep[0];
  const maxBucket = Math.max(...snapshot.buckets, 1);

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="AR recovery"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-foreground">Aging buckets</p>
            <p className="mt-0.5 text-caption text-foreground-subtle">
              Automated follow-ups recovering overdue AR
            </p>
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary-muted px-3.5 py-2.5 text-right">
            <p className="text-caption text-primary">Collected</p>
            <p className="text-lg font-semibold tabular-nums text-primary">
              $<AnimatedNumber value={snapshot.collected} />
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {snapshot.followUp ? (
            <motion.div
              key={snapshot.followUp}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground-muted"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
              {snapshot.followUp}
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="grid gap-3 sm:grid-cols-2">
          {arRecoveryBuckets.map((bucket, index) => {
            const amount = snapshot.buckets[index] ?? 0;
            const width = `${Math.max((amount / maxBucket) * 100, 6)}%`;

            return (
              <div
                key={bucket.key}
                className="rounded-xl border border-border bg-background p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-caption text-foreground-subtle">
                    {bucket.label}
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-foreground">
                    $<AnimatedNumber value={amount} />
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className={`h-full rounded-full ${
                      index >= 2 ? "bg-[#8A6D3B]/70" : "bg-foreground-subtle/50"
                    }`}
                    initial={false}
                    animate={{ width }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-caption text-foreground-subtle">
          Total outstanding: $
          {formatCurrency(snapshot.buckets.reduce((sum, n) => sum + n, 0))}
        </p>
      </div>
    </DemoFrame>
  );
}
