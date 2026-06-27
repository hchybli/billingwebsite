"use client";

import { motion } from "framer-motion";

import { testimonialsContent } from "@/lib/home";
import { useMotionSafe } from "@/hooks/use-motion-safe";

export function Testimonials() {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Customer testimonials" className="section-shell section-padding">
      <div className="container-content">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="grid gap-5 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          {testimonialsContent.map((testimonial) => (
            <motion.li key={testimonial.name} variants={scrollStaggerItem}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-9">
                <blockquote className="flex-1 text-body sm:text-body-lg leading-relaxed text-foreground">
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-6 sm:mt-8">
                  <p className="text-sm font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {testimonial.practice}
                  </p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
