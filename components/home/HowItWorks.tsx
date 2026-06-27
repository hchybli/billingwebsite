"use client";

import {
  ArrowRight,
  ClipboardCheck,
  Link2,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Fragment } from "react";
import { motion } from "framer-motion";

import { howItWorksContent } from "@/lib/home";
import { useMotionSafe } from "@/hooks/use-motion-safe";

const stepIcons: Record<
  (typeof howItWorksContent.steps)[number]["icon"],
  LucideIcon
> = {
  link: Link2,
  clipboard: ClipboardCheck,
  wallet: Wallet,
};

export function HowItWorks() {
  const {
    scrollReveal,
    scrollStaggerContainer,
    scrollStaggerItem,
    scrollViewport,
  } = useMotionSafe();
  const { headline, steps } = howItWorksContent;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-shell section-padding"
    >
      <div className="container-content">
        <motion.h2
          id="how-it-works-heading"
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="text-center text-heading-sm sm:text-heading tracking-[-0.02em]"
        >
          {headline}
        </motion.h2>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mt-10 list-none sm:mt-12 lg:mt-16 lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-start lg:gap-6"
        >
          {steps.map((step, index) => {
            const Icon = stepIcons[step.icon];

            return (
              <Fragment key={step.number}>
                <motion.li
                  variants={scrollStaggerItem}
                  className="mt-10 first:mt-0 lg:mt-0 lg:max-w-xs lg:justify-self-center"
                >
                  <span className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
                    {step.number}
                  </span>
                  <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-foreground-muted">
                    {step.description}
                  </p>
                </motion.li>

                {index < steps.length - 1 && (
                  <motion.li
                    variants={scrollStaggerItem}
                    aria-hidden
                    className="hidden list-none items-center justify-center self-center lg:flex"
                  >
                    <ArrowRight
                      className="h-4 w-4 text-foreground-subtle"
                      strokeWidth={1.5}
                    />
                  </motion.li>
                )}
              </Fragment>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
