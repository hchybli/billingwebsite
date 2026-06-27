"use client";

import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { ProductDeepDive } from "@/lib/product/types";

type ProductDeepDiveProps = {
  sections: ProductDeepDive[];
};

export function ProductDeepDives({ sections }: ProductDeepDiveProps) {
  const { scrollReveal, scrollViewport } = useMotionSafe();

  return (
    <section className="section-shell">
      <div className="container-content flex flex-col gap-section-sm section-padding lg:gap-section">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="text-caption font-medium uppercase tracking-[0.1em] text-primary"
        >
          Deep dive
        </motion.p>

        {sections.map((section) => (
          <ProductDeepDiveBlock key={section.headline} {...section} />
        ))}
      </div>
    </section>
  );
}

function ProductDeepDiveBlock({
  headline,
  body,
  visual,
  reversed = false,
}: ProductDeepDive) {
  const { reduced, scrollReveal, scrollViewport } = useMotionSafe();

  return (
    <article className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 32, scale: reduced ? 1 : 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35, margin: "-10% 0px" }}
        transition={{
          duration: reduced ? 0 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`mockup-shell min-w-0 ${reversed ? "lg:order-2" : "lg:order-1"}`}
      >
        {visual}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ ...scrollViewport, amount: 0.45 }}
        variants={{
          hidden: scrollReveal.hidden,
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: reduced ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: reduced ? 0 : 0.08,
            },
          },
        }}
        className={`min-w-0 max-w-lg ${reversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <h2 className="text-balance text-heading-sm sm:text-heading tracking-[-0.02em]">
          {headline}
        </h2>
        <p className="mt-4 text-body sm:text-body-lg text-foreground-muted sm:mt-5">
          {body}
        </p>
      </motion.div>
    </article>
  );
}
