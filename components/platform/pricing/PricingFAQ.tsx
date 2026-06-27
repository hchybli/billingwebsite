"use client";

import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { FaqItem } from "@/lib/platform/types";

type PricingFAQProps = {
  items: FaqItem[];
};

export function PricingFAQ({ items }: PricingFAQProps) {
  const { scrollReveal, scrollViewport } = useMotionSafe();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className="section-shell section-padding">
      <div className="container-content max-w-3xl">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="text-heading-sm sm:text-heading tracking-[-0.02em]"
        >
          Frequently asked questions
        </motion.h2>

        <ul className="mt-8 list-none divide-y divide-border sm:mt-10">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <li key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left sm:py-6"
                >
                  <span className="text-base font-medium tracking-tight text-foreground">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-5 w-5 shrink-0 text-foreground-subtle transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-body-sm leading-relaxed text-foreground-muted sm:pb-6 sm:text-body">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
