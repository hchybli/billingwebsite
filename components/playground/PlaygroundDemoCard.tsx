"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { useHydrated } from "@/hooks/use-hydrated";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { PlaygroundDemoCard } from "@/lib/playground";

type PlaygroundDemoCardItemProps = {
  card: PlaygroundDemoCard;
  openFullLabel: string;
};

export function PlaygroundDemoCardItem({
  card,
  openFullLabel,
}: PlaygroundDemoCardItemProps) {
  const mounted = useHydrated();
  const { reduced, scrollStaggerItem, scrollViewport } = useMotionSafe();

  const demoBody = (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_20px_40px_-28px_rgba(26,26,26,0.12)]">
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
        <h3 className="text-sm font-semibold tracking-tight text-foreground">
          {card.title}
        </h3>
        <Link
          href={`/sandbox#${card.id}`}
          className="link-ghost shrink-0 text-caption"
        >
          {openFullLabel}
          <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5" aria-hidden />
        </Link>
      </header>

      <div className="min-h-0 flex-1 p-3 sm:p-4 [&_.mockup-shell]:shadow-none">{card.demo}</div>
    </article>
  );

  if (!mounted) {
    return <li className="flex min-w-0 flex-col">{demoBody}</li>;
  }

  return (
    <motion.li variants={scrollStaggerItem} className="flex min-w-0 flex-col">
      <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_20px_40px_-28px_rgba(26,26,26,0.12)]">
        <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            {card.title}
          </h3>
          <Link
            href={`/sandbox#${card.id}`}
            className="link-ghost shrink-0 text-caption"
          >
            {openFullLabel}
            <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5" aria-hidden />
          </Link>
        </header>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ ...scrollViewport, amount: 0.2 }}
          transition={{
            duration: reduced ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="min-h-0 flex-1 p-3 sm:p-4 [&_.mockup-shell]:shadow-none"
        >
          {card.demo}
        </motion.div>
      </article>
    </motion.li>
  );
}
