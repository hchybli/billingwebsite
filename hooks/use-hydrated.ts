"use client";

import { useEffect, useState } from "react";

/** True only after the client has mounted — use to defer client-only UI/animation. */
export function useHydrated() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
