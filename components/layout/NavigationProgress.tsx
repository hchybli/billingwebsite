"use client";

import { motion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";

const TRICKLE_MS = 120;
const COMPLETE_MS = 280;
const BAR_HEIGHT = 2;

function isInternalNavigationLink(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return false;
  }

  if (anchor.target === "_blank" || anchor.hasAttribute("download")) {
    return false;
  }

  try {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) {
      return false;
    }

    const current = new URL(window.location.href);
    return url.pathname !== current.pathname || url.search !== current.search;
  } catch {
    return false;
  }
}

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduced = useHydratedReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (trickleRef.current) {
      clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (completeRef.current) {
      clearTimeout(completeRef.current);
      completeRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (reduced) {
      return;
    }

    clearTimers();
    setVisible(true);
    setProgress(12);

    trickleRef.current = setInterval(() => {
      setProgress((current) => {
        if (current >= 88) {
          return current;
        }
        const increment = Math.max(1, (90 - current) * 0.08);
        return Math.min(88, current + increment);
      });
    }, TRICKLE_MS);
  }, [clearTimers, reduced]);

  const complete = useCallback(() => {
    clearTimers();
    setProgress(100);

    completeRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, COMPLETE_MS);
  }, [clearTimers]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a");
      if (anchor && isInternalNavigationLink(anchor)) {
        start();
      }
    };

    const onPopState = () => {
      start();
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
    };
  }, [clearTimers, start]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    complete();
  }, [pathname, searchParams, complete, visible]);

  if (reduced || !visible) {
    return null;
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[100]"
      style={{ height: BAR_HEIGHT }}
    >
      <motion.div
        className="h-full origin-left bg-primary shadow-[0_0_8px_rgba(14,124,123,0.35)]"
        initial={false}
        animate={{ scaleX: progress / 100, opacity: progress >= 100 ? 0 : 1 }}
        transition={{
          scaleX: { duration: progress >= 100 ? 0.12 : 0.28, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2, delay: progress >= 100 ? 0.08 : 0 },
        }}
        style={{ width: "100%" }}
      />
    </div>
  );
}
