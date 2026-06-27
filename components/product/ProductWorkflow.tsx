"use client";

import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { ProductPageContent } from "@/lib/product/types";

type ProductWorkflowProps = Pick<ProductPageContent, "workflow">;

export function ProductWorkflow({ workflow }: ProductWorkflowProps) {
  const { scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section className="section-shell section-padding">
      <div className="container-content max-w-3xl lg:max-w-none">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
            {workflow.headline}
          </h2>
          {workflow.subhead ? (
            <p className="mt-4 text-body text-foreground-muted">{workflow.subhead}</p>
          ) : null}
        </motion.div>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mt-10 list-none lg:mt-12 lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-start lg:gap-6"
        >
          {workflow.steps.map((step, index) => (
            <Fragment key={step.title}>
              <motion.li
                variants={scrollStaggerItem}
                className="mt-8 first:mt-0 lg:mt-0"
              >
                <span className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-body-sm text-foreground-muted">
                  {step.description}
                </p>
              </motion.li>

              {index < workflow.steps.length - 1 ? (
                <motion.li
                  variants={scrollStaggerItem}
                  aria-hidden
                  className="hidden items-center justify-center self-center lg:flex"
                >
                  <ArrowRight
                    className="h-4 w-4 text-foreground-subtle"
                    strokeWidth={1.5}
                  />
                </motion.li>
              ) : null}
            </Fragment>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
