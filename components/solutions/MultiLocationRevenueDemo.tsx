"use client";

import { motion } from "framer-motion";

import { RevenueDashboardDemo } from "@/components/demos";
import { useAutoplay } from "@/hooks/use-autoplay";

const locations = [
  "All locations",
  "Summit – Downtown",
  "Summit – Westside",
  "Summit – North Park",
] as const;

export function MultiLocationRevenueDemo() {
  const autoplay = useAutoplay({ stepCount: locations.length, interval: 3200 });
  const activeIndex = autoplay.step % locations.length;

  return (
    <div
      ref={autoplay.containerRef}
      className="space-y-4"
      onMouseEnter={autoplay.onMouseEnter}
      onMouseLeave={autoplay.onMouseLeave}
    >
      <div className="flex flex-wrap gap-2">
        {locations.map((location, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.span
              key={location}
              animate={{
                backgroundColor: isActive
                  ? "rgba(230, 243, 243, 1)"
                  : "rgba(250, 250, 248, 1)",
                borderColor: isActive
                  ? "rgba(14, 124, 123, 0.35)"
                  : "rgba(232, 232, 228, 1)",
                color: isActive ? "rgba(14, 124, 123, 1)" : "rgba(107, 107, 107, 1)",
              }}
              className="rounded-full border px-3 py-1 text-caption font-medium"
            >
              {location}
            </motion.span>
          );
        })}
      </div>
      <RevenueDashboardDemo />
    </div>
  );
}
