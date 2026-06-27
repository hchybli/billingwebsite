"use client";

import { motion } from "framer-motion";

import { DemoFrame } from "@/components/demos/DemoFrame";
import { useAutoplay } from "@/hooks/use-autoplay";
import { integrationSystems } from "@/lib/demos/data";

export function IntegrationFlowDemo() {
  const autoplay = useAutoplay({ stepCount: 5, interval: 2200 });
  const activeSource = autoplay.step <= 2 ? autoplay.step : -1;
  const showOutbound = autoplay.step >= 3;

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Integrations"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="p-5 sm:p-6">
        <p className="mb-6 text-center text-caption text-foreground-subtle">
          Connect once — claims, eligibility, and payments stay in sync
        </p>

        <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          <div className="space-y-3">
            {integrationSystems.map((system, index) => {
              const isActive = activeSource === index || autoplay.step >= 3;

              return (
                <motion.div
                  key={system.id}
                  animate={{
                    borderColor: isActive
                      ? "rgba(14, 124, 123, 0.35)"
                      : "rgba(232, 232, 228, 1)",
                    backgroundColor: isActive
                      ? "rgba(230, 243, 243, 0.55)"
                      : "rgba(250, 250, 248, 1)",
                  }}
                  className="rounded-xl border px-4 py-3"
                >
                  <p className="text-sm font-medium text-foreground">
                    {system.label}
                  </p>
                  <p className="text-caption text-foreground-subtle">PMS</p>
                </motion.div>
              );
            })}
          </div>

          <div className="relative hidden h-48 w-24 lg:block" aria-hidden>
            {[0, 1, 2].map((index) => (
              <FlowLine
                key={index}
                active={activeSource === index || autoplay.step >= 3}
                top={`${20 + index * 28}%`}
                direction="in"
                delay={index * 0.1}
              />
            ))}
            <FlowLine
              active={showOutbound}
              top="50%"
              direction="out"
              delay={0}
            />
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{
                boxShadow:
                  autoplay.step >= 1
                    ? "0 0 0 4px rgba(14, 124, 123, 0.12)"
                    : "0 0 0 0px rgba(14, 124, 123, 0)",
              }}
              className="w-full max-w-[220px] rounded-2xl border border-primary/25 bg-primary-muted px-5 py-6 text-center"
            >
              <p className="text-sm font-semibold text-primary">Veridian</p>
              <p className="mt-1 text-caption text-foreground-muted">
                Billing platform
              </p>
            </motion.div>

            <motion.div
              animate={{
                opacity: showOutbound ? 1 : 0.35,
                y: showOutbound ? 0 : 4,
              }}
              className="w-full max-w-[220px] rounded-xl border border-border bg-background px-4 py-3 text-center"
            >
              <p className="text-sm font-medium text-foreground">Payments</p>
              <p className="mt-0.5 text-caption text-foreground-subtle">
                Deposits & patient pay
              </p>
              {showOutbound ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 inline-block rounded-full bg-primary-muted px-2 py-0.5 text-caption font-medium text-primary"
                >
                  Funds posted
                </motion.span>
              ) : null}
            </motion.div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2 lg:hidden">
          {integrationSystems.map((system, index) => (
            <span
              key={system.id}
              className={`rounded-full px-2.5 py-1 text-caption ${
                activeSource === index || autoplay.step >= 3
                  ? "bg-primary-muted text-primary"
                  : "bg-background text-foreground-subtle"
              }`}
            >
              {system.label} → Veridian
            </span>
          ))}
        </div>
      </div>
    </DemoFrame>
  );
}

function FlowLine({
  active,
  top,
  direction,
  delay,
}: {
  active: boolean;
  top: string;
  direction: "in" | "out";
  delay: number;
}) {
  return (
    <div
      className="absolute left-0 right-0 h-px -translate-y-1/2 bg-border"
      style={{ top }}
    >
      <motion.span
        className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary ${
          direction === "in" ? "left-0" : "right-0"
        }`}
        animate={
          active
            ? {
                opacity: [0.3, 1, 0.3],
                x: direction === "in" ? [0, 72, 0] : [0, -72, 0],
              }
            : { opacity: 0.15, x: 0 }
        }
        transition={{
          duration: 1.6,
          repeat: active ? Infinity : 0,
          delay,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
