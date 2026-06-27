"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type AnimatedNumberProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

function formatNumber(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedNumberProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const spring = useSpring(value, {
    stiffness: reducedMotion ? 1000 : 90,
    damping: reducedMotion ? 100 : 22,
    mass: 0.8,
  });
  const [display, setDisplay] = useState(
    `${prefix}${formatNumber(value, decimals)}${suffix}`
  );

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(`${prefix}${formatNumber(latest, decimals)}${suffix}`);
  });

  useEffect(() => {
    spring.set(value);
    if (reducedMotion) {
      setDisplay(`${prefix}${formatNumber(value, decimals)}${suffix}`);
    }
  }, [spring, value, reducedMotion, prefix, suffix, decimals]);

  return (
    <motion.span className={`tabular-nums ${className}`.trim()}>{display}</motion.span>
  );
}
