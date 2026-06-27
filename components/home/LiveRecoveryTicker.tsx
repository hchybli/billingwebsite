"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";
import { liveRecoveryTickerEvents } from "@/lib/home";

export function LiveRecoveryTicker() {
  const reduced = useHydratedReducedMotion();
  const [index, setIndex] = useState(0);
  const event = liveRecoveryTickerEvents[index];

  useEffect(() => {
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % liveRecoveryTickerEvents.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [reduced]);

  const content = (
    <>
      <span className="font-medium tabular-nums text-primary">{event.amount}</span>{" "}
      {event.action} · {event.practice}
    </>
  );

  return (
    <div
      aria-live="polite"
      aria-atomic
      className="mt-6 flex min-h-[1.25rem] items-center gap-2 text-caption text-foreground-muted"
    >
      {!reduced ? (
        <span aria-hidden className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
      ) : null}
      {reduced ? (
        <span className="truncate">{content}</span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={event.id}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="truncate"
          >
            {content}
          </motion.span>
        </AnimatePresence>
      )}
    </div>
  );
}
