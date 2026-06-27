"use client";

import { motion } from "framer-motion";

import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { aboutPageContent } from "@/lib/company/about";
import type { CompanyStat, CompanyValue, TeamMember } from "@/lib/company/types";

export function AboutPageContent() {
  const { heroContainer, heroItem, scrollReveal, scrollViewport } = useMotionSafe();
  const { mission, values, stats, team, closingCta } = aboutPageContent;

  return (
    <>
      <section className="pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="container-content">
          <motion.div
            initial="initial"
            animate="animate"
            variants={heroContainer}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.h1
              variants={heroItem}
              className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] min-[480px]:text-[2.75rem] sm:text-display lg:text-[3.25rem]"
            >
              {mission.headline}
            </motion.h1>
          </motion.div>
        </div>
      </section>

      <section aria-label="Our story" className="section-shell section-padding-compact">
        <div className="container-content mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="space-y-6 text-body sm:space-y-7 sm:text-body-lg text-foreground-muted"
          >
            {mission.narrative.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      </section>

      <ValuesRow values={[...values]} />

      <StatsBand stats={[...stats]} />

      <TeamSection
        headline={team.headline}
        subhead={team.subhead}
        members={[...team.members]}
        placeholderNote={team.placeholderNote}
      />

      <ProductClosingCTA closingCta={closingCta} />
    </>
  );
}

function ValuesRow({ values }: { values: CompanyValue[] }) {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Our values" className="section-shell section-padding-compact">
      <div className="container-content">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {values.map(({ icon: Icon, title, description }) => (
            <motion.li key={title} variants={scrollStaggerItem}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
              </div>
              <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                {title}
              </h2>
              <p className="mt-2 text-body-sm text-foreground-muted">{description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function StatsBand({ stats }: { stats: CompanyStat[] }) {
  const { scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Key statistics" className="section-shell section-padding-compact">
      <div className="container-content">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-12"
        >
          {stats.map((stat) => (
            <motion.li key={stat.label} variants={scrollStaggerItem}>
              <p className="text-[1.75rem] font-semibold tracking-tight text-foreground min-[480px]:text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-none">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-foreground-muted">{stat.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

type TeamSectionProps = {
  headline: string;
  subhead: string;
  members: TeamMember[];
  placeholderNote: string;
};

function TeamSection({ headline, subhead, members, placeholderNote }: TeamSectionProps) {
  const { scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();

  return (
    <section aria-label="Team" className="section-shell section-padding">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollReveal}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
            {headline}
          </h2>
          <p className="mt-4 text-body text-foreground-muted sm:text-body-lg">
            {subhead}
          </p>
          <p className="mt-3 text-caption text-foreground-subtle">{placeholderNote}</p>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={scrollStaggerContainer}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8"
        >
          {members.map((member) => (
            <motion.li key={member.id} variants={scrollStaggerItem}>
              <article className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <div
                  aria-hidden
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-muted to-background text-base font-semibold text-primary"
                >
                  {member.initials}
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-body-sm text-foreground-muted">{member.role}</p>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
