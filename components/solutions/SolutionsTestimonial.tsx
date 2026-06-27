"use client";

import { motion } from "framer-motion";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { SolutionTestimonial } from "@/lib/solutions/types";

type SolutionsTestimonialProps = {
  testimonial: SolutionTestimonial;
};

export function SolutionsTestimonial({ testimonial }: SolutionsTestimonialProps) {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Customer testimonial" className="section-shell section-padding-compact">
      <div className="container-content max-w-3xl">
        <motion.figure
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-12"
        >
          <motion.blockquote
            variants={scrollStaggerItem}
            className="text-body sm:text-body-lg leading-relaxed text-foreground lg:text-xl lg:leading-relaxed"
          >
            <p>&ldquo;{testimonial.quote}&rdquo;</p>
          </motion.blockquote>
          <motion.figcaption
            variants={scrollStaggerItem}
            className="mt-8 border-t border-border pt-6 sm:mt-10"
          >
            <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
            <p className="mt-1 text-sm text-foreground-muted">{testimonial.role}</p>
            {testimonial.isPlaceholder ? (
              <p className="mt-3 text-[11px] text-foreground-subtle">
                {/* PLACEHOLDER — illustrative testimonial; replace with verified customer story */}
                Illustrative customer quote
              </p>
            ) : null}
          </motion.figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
