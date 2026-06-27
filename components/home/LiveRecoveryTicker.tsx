"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { liveRecoveryTickerEvents } from "@/lib/home";

export function LiveRecoveryTicker() {
  const reduced = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const event = liveRecoveryTickerEvents[index];

  useEffect(() => {
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % liveRecoveryTickerEvents.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [reduced]);

  if (reduced) {
    const first = liveRecoveryTickerEvents[0];
    return (
      <p className="mt-6 text-caption text-foreground-muted">
        <span className="font-medium text-primary">{first.amount}</span> {first.action}{" "}
        · {first.practice}
      </p>
    );
  }

  return (
    <div
      aria-live="polite"
      aria-atomic
      className="mt-6 flex min-h-[1.25rem] items-center gap-2 text-caption text-foreground-muted"
    >
      <span
        aria-hidden
        className="relative flex h-1.5 w-1.5 shrink-0"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={event.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="truncate"
        >
          <span className="font-medium tabular-nums text-primary">{event.amount}</span>{" "}
          {event.action} · {event.practice}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
