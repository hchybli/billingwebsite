"use client";

import {
  Eye,
  FileKey,
  Lock,
  ScrollText,
  Server,
  Shield,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

import { ProductClosingCTA } from "@/components/product/ProductClosingCTA";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { securityPageContent } from "@/lib/platform/security";

const cardIcons = [Shield, Lock, Users, ScrollText, FileKey, Server] as const;

export function SecurityPageContent() {
  const { heroContainer, heroItem, scrollReveal, scrollStaggerContainer, scrollStaggerItem, scrollViewport } =
    useMotionSafe();
  const { hero, disclaimer, cards, practices, closingNote, closingCta } =
    securityPageContent;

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

      <section aria-label="Compliance notice" className="section-shell section-padding-compact">
        <div className="container-content max-w-3xl">
          <motion.aside
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex gap-4">
              <Eye className="mt-0.5 h-5 w-5 shrink-0 text-foreground-subtle" aria-hidden />
              <div>
                <p className="text-sm font-medium text-foreground">{disclaimer.title}</p>
                <p className="mt-2 text-body-sm leading-relaxed text-foreground-muted">
                  {disclaimer.body}
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      <section aria-label="Security practices" className="section-shell section-padding-compact">
        <div className="container-content">
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollStaggerContainer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {cards.map((card, index) => {
              const Icon = cardIcons[index] ?? Shield;

              return (
                <motion.li key={card.title} variants={scrollStaggerItem}>
                  <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground-muted">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                    </div>
                    <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                      {card.title}
                    </h2>
                    <p className="mt-2 flex-1 text-body-sm leading-relaxed text-foreground-muted">
                      {card.description}
                    </p>
                  </article>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      <section aria-label="Operational practices" className="section-shell section-padding">
        <div className="container-content max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            variants={scrollReveal}
          >
            <h2 className="text-heading-sm sm:text-heading tracking-[-0.02em]">
              {practices.headline}
            </h2>
            <ul className="mt-8 list-none space-y-4">
              {practices.items.map((item) => (
                <li key={item} className="flex gap-3 text-body text-foreground-muted">
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-body-sm leading-relaxed text-foreground-subtle">
              {closingNote}
            </p>
          </motion.div>
        </div>
      </section>

      <ProductClosingCTA closingCta={closingCta} />
    </>
  );
}
