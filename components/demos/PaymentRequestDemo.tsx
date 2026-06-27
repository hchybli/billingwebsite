"use client";

import { AnimatePresence, motion } from "framer-motion";

import { AnimatedNumber } from "@/components/demos/AnimatedNumber";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { StatusBadge } from "@/components/demos/StatusBadge";
import { useAutoplay } from "@/hooks/use-autoplay";
import { paymentRequest } from "@/lib/demos/data";

export function PaymentRequestDemo() {
  const autoplay = useAutoplay({ stepCount: 5, interval: 2400 });

  const showBubble = autoplay.step >= 1 && autoplay.step <= 3;
  const isPaid = autoplay.step >= 3;
  const outstanding = isPaid ? 0 : paymentRequest.amount;
  const collected = isPaid ? paymentRequest.amount : 0;

  return (
    <DemoFrame
      ref={autoplay.containerRef}
      title="Veridian"
      subtitle="Payments"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <div className="rounded-xl border border-border bg-background p-4">
          <p className="text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
            Send request
          </p>
          <div className="mt-4 space-y-3">
            <div>
              <p className="text-caption text-foreground-subtle">Patient</p>
              <p className="text-sm font-medium text-foreground">
                {paymentRequest.patient}
              </p>
            </div>
            <div>
              <p className="text-caption text-foreground-subtle">Balance due</p>
              <p className="text-lg font-semibold text-foreground">
                ${paymentRequest.amount.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-caption text-foreground-subtle">Delivery</p>
              <p className="text-sm text-foreground-muted">
                {paymentRequest.method}
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            tabIndex={-1}
            aria-hidden
            animate={{
              opacity: autoplay.step >= 1 ? 0.6 : 1,
              scale: autoplay.step === 1 ? 0.98 : 1,
            }}
            className="btn-primary mt-5 w-full"
          >
            {autoplay.step >= 1 ? "Sent" : "Send payment link"}
          </motion.button>
        </div>

        <div className="relative flex min-h-[14rem] flex-col rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">Patient thread</p>
            <StatusBadge status={isPaid ? "Paid" : "Pending"} showDot />
          </div>

          <div className="relative mt-4 flex-1">
            <AnimatePresence mode="wait">
              {showBubble ? (
                <motion.div
                  key="bubble"
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-[90%] rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 shadow-sm"
                >
                  <p className="text-caption text-foreground-subtle">Veridian</p>
                  <p className="mt-1 text-sm text-foreground">
                    Hi {paymentRequest.patient.split(" ")[0]}, your balance of $
                    {paymentRequest.amount.toLocaleString()} is ready. Tap to pay
                    securely.
                  </p>
                  {isPaid ? (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-caption font-medium text-primary"
                    >
                      Payment received · just now
                    </motion.p>
                  ) : autoplay.step >= 2 ? (
                    <p className="mt-2 text-caption text-foreground-subtle">
                      Delivered · awaiting payment
                    </p>
                  ) : null}
                </motion.div>
              ) : (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-foreground-subtle"
                >
                  Compose a request to start the conversation.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-4 sm:col-span-2">
          <p className="text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
            Ledger
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption text-foreground-subtle">Outstanding AR</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                $<AnimatedNumber value={outstanding} />
              </p>
            </div>
            <div>
              <p className="text-caption text-foreground-subtle">Collected today</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-primary">
                $<AnimatedNumber value={collected} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
