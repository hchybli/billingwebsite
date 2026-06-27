"use client";

import { motion } from "framer-motion";

import { IntegrationFlowDemo } from "@/components/demos";
import { PlaceholderLogo } from "@/components/home/PlaceholderLogo";
import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { Button } from "@/components/ui/Button";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { integrationsPageContent } from "@/lib/platform/integrations";

export function IntegrationsPageContent() {
  const {
    heroContainer,
    heroItem,
    heroVisual,
    scrollReveal,
    scrollStaggerContainer,
    scrollStaggerItem,
    scrollViewport,
  } = useMotionSafe();
  const { hero, systems, systemsNote, sync, closingCta } = integrationsPageContent;

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="container-content">
          <div className="grid min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
            <motion.div
              initial="initial"
              animate="animate"
              variants={heroContainer}
              className="min-w-0 max-w-xl lg:max-w-none"
            >
              <motion.h1
                variants={heroItem}
                className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display lg:text-[3.25rem] lg:leading-[1.05]"
              >
                {hero.headline}
              </motion.h1>
              <motion.p
                variants={heroItem}
                className="mt-5 max-w-lg text-body sm:text-body-lg text-foreground-muted sm:mt-6"
              >
                {hero.subhead}
              </motion.p>
              <motion.div variants={heroItem} className="mt-8 sm:mt-10">
                <Button variant="primary" href={hero.cta.href}>
                  {hero.cta.label}
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial="initial"
              animate="animate"
              variants={heroVisual}
              className="mockup-shell min-w-0 lg:justify-self-end"
            >
              <IntegrationFlowDemo />
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-label="Supported systems" className="section-shell section-padding-compact">
        <div className="container-content">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
              Supported practice management systems
            </h2>
            <p className="mt-4 text-body-sm text-foreground-subtle">{systemsNote}</p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-5"
          >
            {systems.map((system) => (
              <motion.li key={system.id} variants={scrollStaggerItem}>
                <div className="flex h-full items-center justify-center rounded-2xl border border-border bg-surface px-4 py-6 sm:py-8">
                  <PlaceholderLogo name={system.name} initials={system.initials} />
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section aria-label="How syncing works" className="section-shell section-padding">
        <div className="container-content max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
          >
            <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
              {sync.headline}
            </h2>
            <p className="mt-4 text-body text-foreground-muted sm:text-body-lg">
              {sync.subhead}
            </p>
          </motion.div>

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="mt-10 list-none space-y-8 sm:mt-12"
          >
            {sync.steps.map((step, index) => (
              <motion.li key={step.title} variants={scrollStaggerItem} className="flex gap-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-caption font-medium text-foreground-subtle">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body-sm leading-relaxed text-foreground-muted sm:text-body">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <ProductClosingCTA closingCta={closingCta} />
    </>
  );
}
