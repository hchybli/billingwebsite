"use client";

import { motion } from "framer-motion";

import { AnimatedNumber } from "@/components/demos/AnimatedNumber";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { claimsPerformanceStats } from "@/lib/content";

export function RejectionsComparison() {
  const { scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <DemoFrame title="Veridian" subtitle="Claims performance">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        variants={scrollStaggerContainer}
        className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6"
      >
        <motion.div variants={scrollStaggerItem}>
          <ComparisonColumn
            label="Before Veridian"
            tone="muted"
            metrics={claimsPerformanceStats.before}
          />
        </motion.div>
        <motion.div variants={scrollStaggerItem}>
          <ComparisonColumn
            label="With Veridian"
            tone="primary"
            metrics={claimsPerformanceStats.after}
          />
        </motion.div>
      </motion.div>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        variants={scrollReveal}
        className="border-t border-border px-5 py-2.5 text-center text-[11px] text-foreground-subtle sm:px-6"
      >
        {/* PLACEHOLDER — illustrative metrics; replace with verified customer data */}
        Illustrative performance comparison
      </motion.p>
    </DemoFrame>
  );
}

type PerformanceMetrics = {
  rejectionRate: number;
  resubmissions: number;
  daysToPay: number;
};

function ComparisonColumn({
  label,
  tone,
  metrics,
}: {
  label: string;
  tone: "muted" | "primary";
  metrics: PerformanceMetrics;
}) {
  const isPrimary = tone === "primary";

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 ${
        isPrimary
          ? "border-primary/25 bg-primary-muted/40"
          : "border-border bg-background"
      }`}
    >
      <p
        className={`text-caption font-medium uppercase tracking-[0.06em] ${
          isPrimary ? "text-primary" : "text-foreground-subtle"
        }`}
      >
        {label}
      </p>

      <dl className="mt-4 space-y-4">
        <Metric
          label="Rejection rate"
          value={`${metrics.rejectionRate}%`}
          highlight={isPrimary}
        />
        <Metric
          label="Resubmissions / mo"
          value={metrics.resubmissions}
          animated={isPrimary}
          highlight={isPrimary}
        />
        <Metric
          label="Avg. days to pay"
          value={metrics.daysToPay}
          animated={isPrimary}
          highlight={isPrimary}
        />
      </dl>
    </div>
  );
}

function Metric({
  label,
  value,
  animated = false,
  highlight = false,
}: {
  label: string;
  value: string | number;
  animated?: boolean;
  highlight?: boolean;
}) {
  return (
    <div>
      <dt className="text-caption text-foreground-subtle">{label}</dt>
      <dd
        className={`mt-1 text-xl font-semibold tabular-nums tracking-tight ${
          highlight ? "text-primary" : "text-foreground"
        }`}
      >
        {animated && typeof value === "number" ? (
          <AnimatedNumber value={value} />
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
