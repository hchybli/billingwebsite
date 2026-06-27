"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Returns prefers-reduced-motion only after mount so SSR and hydration share the same DOM. */
export function useHydratedReducedMotion() {
  const prefersReduced = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? prefersReduced : false;
}
