"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { DemoFrame } from "@/components/demos/DemoFrame";
import { FakeCursor } from "@/components/demos/FakeCursor";
import { useAutoplay } from "@/hooks/use-autoplay";
import { scrubberFields } from "@/lib/demos/data";

type FieldState = "idle" | "error" | "fixed";

export function ClaimScrubberDemo() {
  const autoplay = useAutoplay({ stepCount: 4, interval: 2800 });
  const [code, setCode] = useState(scrubberFields.code.wrong);
  const [manualMode, setManualMode] = useState(false);
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const [fieldRef, setFieldRef] = useState<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const isCorrect = code === scrubberFields.code.correct;
  const fieldState: FieldState = isCorrect
    ? "fixed"
    : autoplay.step >= 1 || manualMode
      ? "error"
      : "idle";

  useEffect(() => {
    if (manualMode) return;
    if (autoplay.step <= 1) {
      setCode(scrubberFields.code.wrong);
    } else if (autoplay.step >= 2) {
      setCode(scrubberFields.code.correct);
    }
  }, [autoplay.step, manualMode]);

  useEffect(() => {
    if (!containerEl || !fieldRef) return;
    if (autoplay.step !== 1 || manualMode) {
      setCursor((prev) => ({ ...prev, visible: false }));
      return;
    }

    const container = containerEl.getBoundingClientRect();
    const field = fieldRef.getBoundingClientRect();
    setCursor({
      x: field.left - container.left + 12,
      y: field.top - container.top + 10,
      visible: true,
    });
  }, [autoplay.step, manualMode, containerEl, fieldRef]);

  const fixCode = () => {
    setManualMode(true);
    setCode(scrubberFields.code.correct);
  };

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Claim scrubber"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div
        ref={setContainerEl}
        className="relative p-5 sm:p-6"
      >
        <p className="text-sm font-medium text-foreground">New claim</p>
        <p className="mt-0.5 text-caption text-foreground-subtle">
          Errors flagged inline before submission
        </p>

        <div className="mt-5 space-y-4">
          <Field label="Patient" value={scrubberFields.patient} />
          <Field label="Procedure" value={scrubberFields.procedure} />
          <div ref={setFieldRef}>
            <Field
              label="Procedure code"
              value={code}
              state={fieldState}
              message={
                fieldState === "error"
                  ? "Code doesn't match procedure — expected D2391"
                  : fieldState === "fixed"
                    ? "Code verified · ready to submit"
                    : undefined
              }
              action={
                fieldState === "error" ? (
                  <button
                    type="button"
                    onClick={fixCode}
                    className="mt-2 text-caption font-medium text-primary hover:underline"
                  >
                    Apply fix
                  </button>
                ) : null
              }
            />
          </div>
          <Field label="Tooth #" value={scrubberFields.tooth.correct} />
          <Field label="Fee" value={scrubberFields.fee} />
        </div>

        <AnimatePresence>
          {fieldState === "fixed" ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex items-center gap-2 rounded-xl border border-primary/20 bg-primary-muted px-3.5 py-3 text-sm font-medium text-primary"
            >
              <span aria-hidden>✓</span>
              Claim scrubbed clean — no resubmission needed
            </motion.div>
          ) : null}
        </AnimatePresence>

        <FakeCursor
          visible={cursor.visible}
          x={cursor.x}
          y={cursor.y}
          clicking={autoplay.step === 2 && !manualMode}
        />
      </div>
    </DemoFrame>
  );
}

function Field({
  label,
  value,
  state = "idle",
  message,
  action,
}: {
  label: string;
  value: string;
  state?: FieldState;
  message?: string;
  action?: ReactNode;
}) {
  const borderClass =
    state === "error"
      ? "border-[#9B3A3A]/40 bg-[#FDEEEE]/40"
      : state === "fixed"
        ? "border-primary/30 bg-primary-muted/30"
        : "border-border bg-background";

  const textClass =
    state === "error"
      ? "text-[#9B3A3A]"
      : state === "fixed"
        ? "text-primary"
        : "text-foreground-muted";

  return (
    <div>
      <label className="text-caption text-foreground-subtle">{label}</label>
      <motion.div
        layout
        className={`mt-1.5 rounded-lg border px-3 py-2.5 transition-colors ${borderClass}`}
        animate={
          state === "error"
            ? { x: [0, -3, 3, -2, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.35 }}
      >
        <p className="text-sm font-medium text-foreground">{value}</p>
        {message ? (
          <p className={`mt-1 text-caption ${textClass}`}>{message}</p>
        ) : null}
        {action}
      </motion.div>
    </div>
  );
}
