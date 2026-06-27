"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import {
  ClaimLifecycleDemo,
  ClaimScrubberDemo,
  PaymentRequestDemo,
  RevenueDashboardDemo,
} from "@/components/demos";
import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { CaseStudyCard } from "@/components/resources/case-studies/CaseStudyCard";
import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { bookDemo, launchSandbox } from "@/lib/product/shared";
import {
  caseStudies,
  getCaseStudy,
  getOtherCaseStudies,
  type CaseStudyDemoId,
} from "@/lib/case-studies";

const demoComponents: Record<CaseStudyDemoId, ReactNode> = {
  "claim-lifecycle": <ClaimLifecycleDemo />,
  "revenue-dashboard": <RevenueDashboardDemo />,
  "claim-scrubber": <ClaimScrubberDemo />,
  "payment-request": <PaymentRequestDemo />,
};

export function CaseStudiesIndexContent() {
  const { heroContainer, heroItem, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <>
      <section className="pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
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
              Case studies
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 text-body sm:text-body-lg text-foreground-muted"
            >
              Real results from practices that switched to Veridian — fewer denials, faster
              collections, and more time for patients.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section aria-label="Case studies" className="section-shell section-padding">
        <div className="container-content">
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {caseStudies.map((study) => (
              <motion.li key={study.slug} variants={scrollStaggerItem}>
                <CaseStudyCard study={study} />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <ProductClosingCTA
        closingCta={{
          headline: "Ready for results like these?",
          subhead: "Book a demo and we'll show you what Veridian can do for your practice.",
          primary: bookDemo,
          secondary: launchSandbox,
        }}
      />
    </>
  );
}

type CaseStudyDetailContentProps = {
  slug: string;
};

function NarrativeSection({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <div>
      <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-body leading-relaxed text-foreground-muted">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyDetailContent({ slug }: CaseStudyDetailContentProps) {
  const { scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();
  const study = getCaseStudy(slug);

  if (!study) return null;

  const others = getOtherCaseStudies(slug, 2);

  return (
    <>
      <article className="pb-section-sm pt-12 sm:pt-16 lg:pb-section lg:pt-20">
        <div className="container-content">
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-caption font-medium uppercase tracking-[0.1em] text-primary">
              {study.segment}
            </p>
            <h1 className="mt-4 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem]">
              {study.title}
            </h1>
          </header>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 sm:mt-12 sm:grid-cols-4 sm:gap-8"
          >
            <motion.li
              variants={scrollStaggerItem}
              className="col-span-2 text-center sm:col-span-1 sm:col-start-2"
            >
              <p className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
                {study.headlineStat}
              </p>
              <p className="mt-2 text-sm text-foreground-muted">
                {study.headlineStatLabel}
              </p>
            </motion.li>
            {study.stats.map((stat) => (
              <motion.li key={stat.label} variants={scrollStaggerItem} className="text-center">
                <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-caption text-foreground-muted">{stat.label}</p>
              </motion.li>
            ))}
          </motion.ul>

          <div className="mx-auto mt-12 max-w-3xl space-y-10 sm:mt-16 sm:space-y-12">
            <NarrativeSection title="The challenge" paragraphs={study.challenge} />
            <NarrativeSection title="The solution" paragraphs={study.solution} />
            <NarrativeSection title="The results" paragraphs={study.results} />
          </div>

          <motion.figure
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="mx-auto mt-12 max-w-2xl rounded-2xl border border-border bg-surface p-8 sm:mt-16 sm:p-10"
          >
            <blockquote className="text-center text-body leading-relaxed text-foreground sm:text-body-lg">
              <p>&ldquo;{study.quote.text}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 text-center">
              <p className="text-sm font-medium text-foreground">{study.quote.name}</p>
              <p className="mt-1 text-sm text-foreground-muted">{study.quote.role}</p>
            </figcaption>
          </motion.figure>

          <EmbeddedDemo className="mockup-shell mx-auto mt-12 max-w-4xl sm:mt-16">
            {demoComponents[study.demoId]}
          </EmbeddedDemo>
        </div>
      </article>

      {others.length > 0 ? (
        <section aria-label="More case studies" className="section-shell section-padding">
          <div className="container-content">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              variants={scrollReveal}
              className="text-heading-sm sm:text-heading tracking-[-0.02em]"
            >
              More case studies
            </motion.h2>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={scrollViewport}
              variants={scrollStaggerContainer}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10"
            >
              {others.map((item) => (
                <motion.li key={item.slug} variants={scrollStaggerItem}>
                  <CaseStudyCard study={item} />
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>
      ) : null}

      <ProductClosingCTA
        closingCta={{
          headline: "Want results like these?",
          subhead: "Let's talk about what Veridian can do for your practice.",
          primary: bookDemo,
          secondary: launchSandbox,
        }}
      />
    </>
  );
}
