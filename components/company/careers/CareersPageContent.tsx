"use client";

import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import { careersPageContent } from "@/lib/company/careers";
import type { OpenRole } from "@/lib/company/types";

export function CareersPageContent() {
  const { heroContainer, heroItem, scrollReveal, scrollViewport } = useMotionSafe();
  const { hero, culture, roles, fallbackCta } = careersPageContent;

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

      <section aria-label="Culture" className="section-shell section-padding-compact">
        <div className="container-content max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
          >
            <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
              {culture.headline}
            </h2>
            <ul className="mt-8 list-none space-y-4">
              {culture.items.map((item) => (
                <li key={item} className="flex gap-3 text-body text-foreground-muted">
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section aria-label="Open roles" className="section-shell section-padding">
        <div className="container-content max-w-3xl">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="text-heading-sm sm:text-heading tracking-[-0.02em]"
          >
            Open roles
          </motion.h2>

          <ul className="mt-8 list-none divide-y divide-border sm:mt-10">
            {roles.map((role) => (
              <RoleItem key={role.id} role={role} />
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="General inquiry" className="cta-band">
        <div className="container-content section-padding">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-heading-sm sm:text-heading lg:text-[2.75rem] lg:leading-[1.1] lg:tracking-[-0.025em]">
              {fallbackCta.headline}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-body sm:text-body-lg text-[var(--cta-muted)]">
              {fallbackCta.subhead}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
              <Link href={fallbackCta.primary.href} className="btn-primary-light">
                {fallbackCta.primary.label}
              </Link>
              <Link href={fallbackCta.secondary.href} className="btn-secondary-light">
                {fallbackCta.secondary.label}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function RoleItem({ role }: { role: OpenRole }) {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 py-6 text-left sm:py-7"
      >
        <div className="min-w-0">
          <p className="text-base font-semibold tracking-tight text-foreground">
            {role.title}
          </p>
          <p className="mt-1.5 text-body-sm text-foreground-muted">
            {role.department} · {role.location} · {role.type}
          </p>
        </div>
        <ChevronDown
          className={`mt-1 h-5 w-5 shrink-0 text-foreground-subtle transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 sm:pb-7">
              <p className="text-body-sm leading-relaxed text-foreground-muted sm:text-body">
                {role.summary}
              </p>
              <p className="mt-5 text-sm font-medium text-foreground">What you&apos;ll do</p>
              <ul className="mt-3 list-none space-y-2">
                {role.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-body-sm text-foreground-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                Apply via contact form →
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
