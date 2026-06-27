"use client";

import { AnimatePresence, motion } from "framer-motion";

import { DemoFrame } from "@/components/demos/DemoFrame";
import { ProgressTrack } from "@/components/demos/ProgressTrack";
import { StatusBadge } from "@/components/demos/StatusBadge";
import { useAutoplay } from "@/hooks/use-autoplay";
import {
  claimListRows,
  claimPipelineSteps,
  getClaimStatus,
} from "@/lib/demos/data";

export function ClaimLifecycleDemo() {
  const autoplay = useAutoplay({ stepCount: 4, interval: 2600 });

  const activeStatus = getClaimStatus(autoplay.step);

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Claims"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="space-y-5 p-5 sm:p-6">
        <ProgressTrack steps={claimPipelineSteps} currentStep={autoplay.step} />

        <AnimatePresence>
          {autoplay.step === 1 ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-2 rounded-xl border border-primary/20 bg-primary-muted px-3.5 py-3"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                ✓
              </span>
              <div>
                <p className="text-sm font-medium text-primary">Error caught</p>
                <p className="mt-0.5 text-caption text-foreground-muted">
                  Invalid procedure code auto-corrected before submission.
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="overflow-hidden rounded-xl border border-border">
          <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-border bg-background/80 px-4 py-2.5 text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
            <span>Claim</span>
            <span className="hidden sm:block">Amount</span>
            <span className="text-right">Status</span>
          </div>

          <ul>
            {claimListRows.map((claim, index) => {
              const isActive = claim.active;
              const status = isActive
                ? activeStatus
                : index === 1
                  ? "Submitted"
                  : "Paid";

              return (
                <motion.li
                  key={claim.id}
                  layout
                  className={`grid grid-cols-[1fr_auto_auto] items-center gap-3 px-4 py-3.5 ${
                    index !== claimListRows.length - 1 ? "border-b border-border" : ""
                  } ${isActive ? "bg-primary/[0.04]" : ""}`}
                  animate={
                    isActive
                      ? {
                          boxShadow:
                            autoplay.step >= 1
                              ? "inset 3px 0 0 0 rgba(14, 124, 123, 1)"
                              : "inset 0 0 0 0 rgba(14, 124, 123, 0)",
                        }
                      : {}
                  }
                  transition={{ duration: 0.35 }}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {claim.patient}
                    </p>
                    <p className="truncate text-caption text-foreground-subtle">
                      {claim.procedure} · {claim.id.toUpperCase()}
                    </p>
                  </div>
                  <span className="hidden text-sm tabular-nums text-foreground-muted sm:block">
                    {claim.amount}
                  </span>
                  <div className="flex justify-end">
                    {isActive && status === "Draft" ? (
                      <span className="rounded-full border border-border bg-background px-2.5 py-1 text-caption font-medium text-foreground-muted">
                        Draft
                      </span>
                    ) : (
                      <StatusBadge
                        status={
                          isActive
                            ? (status as "Pending" | "Submitted" | "Paid")
                            : index === 1
                              ? "Submitted"
                              : "Paid"
                        }
                      />
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </DemoFrame>
  );
}
