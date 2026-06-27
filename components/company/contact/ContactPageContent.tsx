"use client";

import { motion } from "framer-motion";

import { DemoRequestForm } from "@/components/company/contact/DemoRequestForm";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { contactPageContent } from "@/lib/company/contact";

export function ContactPageContent() {
  const { heroContainer, heroItem, scrollReveal, scrollViewport } = useMotionSafe();
  const { hero, expectations, testimonial } = contactPageContent;

  return (
    <section className="pb-section-sm pt-12 sm:pt-16 lg:pb-section lg:pt-20">
      <div className="container-content">
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="min-w-0 lg:sticky lg:top-28 lg:self-start"
          >
            <motion.h1
              variants={heroItem}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display lg:text-[3rem]"
            >
              {hero.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 max-w-lg text-body sm:text-body-lg text-foreground-muted"
            >
              {hero.subhead}
            </motion.p>

            <motion.div variants={heroItem} className="mt-10 space-y-6">
              <h2 className="text-sm font-medium uppercase tracking-[0.08em] text-foreground-subtle">
                What to expect
              </h2>
              <ul className="list-none space-y-5">
                {expectations.map((item) => (
                  <li key={item.title}>
                    <p className="text-base font-medium tracking-tight text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-body-sm leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.figure
              variants={heroItem}
              className="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <blockquote className="text-body-sm leading-relaxed text-foreground sm:text-body">
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                <p className="mt-0.5 text-sm text-foreground-muted">{testimonial.role}</p>
              </figcaption>
            </motion.figure>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="min-w-0"
          >
            <DemoRequestForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
