"use client";

import { useHydrated } from "@/hooks/use-hydrated";

/** Gate hero enter animations until after hydration. */
export function useHeroMotion() {
  const mounted = useHydrated();
  return {
    mounted,
    initial: false as const,
    animate: mounted ? ("animate" as const) : (false as const),
  };
}
