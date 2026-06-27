"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import {
  ClaimLifecycleDemo,
  EligibilityCheckDemo,
  IntegrationFlowDemo,
  PaymentRequestDemo,
  RevenueDashboardDemo,
} from "@/components/demos";
import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { howItWorksPageContent } from "@/lib/platform/integrations";
import type { WorkflowStep } from "@/lib/platform/types";

const stepDemos: Record<string, ReactNode> = {
  connect: <IntegrationFlowDemo />,
  verify: <EligibilityCheckDemo />,
  submit: <ClaimLifecycleDemo />,
  collect: <PaymentRequestDemo />,
  report: <RevenueDashboardDemo />,
};

export function HowItWorksPageContent() {
  const { heroContainer, heroItem } = useMotionSafe();
  const { hero, steps, closingCta } = howItWorksPageContent;

  return (
    <>
      <section className="pb-6 pt-12 sm:pb-8 sm:pt-16 lg:pt-20">
        <div className="container-content">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.h1
              variants={heroItem}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display"
            >
              {hero.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 text-body sm:text-body-lg text-foreground-muted"
            >
              {hero.subhead}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section aria-label="Workflow walkthrough" className="section-shell">
        <div className="container-content">
          {steps.map((step, index) => (
            <WorkflowScrollStep
              key={step.id}
              step={step}
              demo={stepDemos[step.id]}
              reversed={index % 2 === 1}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </section>

      <ProductClosingCTA closingCta={closingCta} />
    </>
  );
}

type WorkflowScrollStepProps = {
  step: WorkflowStep;
  demo: ReactNode;
  reversed: boolean;
  isLast: boolean;
};

function WorkflowScrollStep({
  step,
  demo,
  reversed,
  isLast,
}: WorkflowScrollStepProps) {
  const { reduced, scrollReveal, scrollViewport } = useMotionSafe();

  return (
    <article
      className={`grid min-h-[85vh] min-w-0 items-center gap-10 py-section-sm sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 ${
        isLast ? "pb-section-sm lg:pb-section" : ""
      }`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ ...scrollViewport, amount: 0.45 }}
        variants={scrollReveal}
        className={`min-w-0 max-w-lg ${reversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <span className="text-caption font-medium uppercase tracking-[0.1em] text-primary">
          Step {step.number}
        </span>
        <h2 className="mt-4 text-balance text-heading-sm sm:text-heading tracking-[-0.02em]">
          {step.title}
        </h2>
        <p className="mt-4 text-body sm:text-body-lg text-foreground-muted sm:mt-5">
          {step.description}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 32, scale: reduced ? 1 : 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.35, margin: "-10% 0px" }}
        transition={{
          duration: reduced ? 0 : 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`mockup-shell min-w-0 ${reversed ? "lg:order-1" : "lg:order-2"}`}
      >
        {demo}
      </motion.div>
    </article>
  );
}
