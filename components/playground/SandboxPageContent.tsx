"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

import { EmbeddedDemo } from "@/components/demos/EmbeddedDemo";
import { SandboxSlideOver } from "@/components/sandbox/SandboxSlideOver";
import { ExpandOriginLink } from "@/components/ui/ExpandOriginLink";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { conversionTiers } from "@/lib/content";
import { type PlaygroundDemoCard, playgroundDemoCards } from "@/lib/playground";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export function SandboxPageContent() {
  const { scrollReveal, scrollViewport } = useMotionSafe();
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const [activeDemo, setActiveDemo] = useState<PlaygroundDemoCard | null>(null);

  const openDemo = useCallback((card: PlaygroundDemoCard) => {
    setActiveDemo(card);
  }, []);

  const closeDemo = useCallback(() => {
    setActiveDemo(null);
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) {
        setActiveDemo(null);
        return;
      }
      const card = playgroundDemoCards.find((item) => item.id === id);
      if (card && isMobile) {
        setActiveDemo(card);
      } else if (card && !isMobile) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [isMobile]);

  return (
    <>
      <section className="border-b border-border pb-8 pt-12 sm:pt-16">
        <div className="container-content flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-caption font-medium uppercase tracking-[0.1em] text-primary">
              Sandbox
            </p>
            <h1 className="mt-3 text-heading-sm sm:text-heading tracking-[-0.02em]">
              Full demo workspace
            </h1>
            <p className="mt-3 max-w-lg text-body-sm text-foreground-muted sm:text-body">
              Every simulation at full size — interact, pause on hover, scroll between demos.
            </p>
            {isMobile ? (
              <p className="mt-3 max-w-md rounded-xl border border-border bg-background px-3.5 py-2.5 text-caption text-foreground-muted">
                Tap a demo below to open it in a panel. For the full layout, try desktop —
                or visit the{" "}
                <Link href={conversionTiers.playground.href} className="text-primary underline-offset-2 hover:underline">
                  playground
                </Link>
                .
              </p>
            ) : null}
          </div>
          <Link href={conversionTiers.playground.href} className="link-ghost text-body-sm">
            ← Back to playground
          </Link>
        </div>
      </section>

      {isMobile ? (
        <section className="section-padding-compact">
          <div className="container-content">
            <ul className="list-none space-y-3">
              {playgroundDemoCards.map((card) => (
                <li key={card.id}>
                  <button
                    type="button"
                    onClick={() => openDemo(card)}
                    className="flex w-full items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4 text-left transition-colors hover:border-primary/30 hover:bg-background"
                  >
                    <span className="text-sm font-semibold tracking-tight text-foreground">
                      {card.title}
                    </span>
                    <span className="text-caption text-primary">Open →</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="section-padding">
          <div className="container-content flex flex-col gap-section-sm lg:gap-section">
            {playgroundDemoCards.map((card) => (
              <motion.article
                key={card.id}
                id={card.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ ...scrollViewport, amount: 0.15 }}
                variants={scrollReveal}
                className="scroll-mt-24"
              >
                <h2 className="mb-6 text-lg font-semibold tracking-tight text-foreground">
                  {card.title}
                </h2>
                <EmbeddedDemo amount={0.15}>{card.demo}</EmbeddedDemo>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      <SandboxSlideOver
        open={Boolean(activeDemo)}
        title={activeDemo?.title ?? ""}
        onClose={closeDemo}
      >
        {activeDemo?.demo}
      </SandboxSlideOver>

      <section aria-label="Get started" className="cta-band">
        <div className="container-content section-padding-compact text-center">
          <p className="text-body text-[var(--cta-muted)]">
            Ready to see this with your practice data?
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={conversionTiers.demo.href} className="btn-primary-light">
              {conversionTiers.demo.label}
            </Link>
            <ExpandOriginLink href={conversionTiers.playground.href} className="btn-secondary-light">
              {conversionTiers.playground.label}
            </ExpandOriginLink>
          </div>
        </div>
      </section>
    </>
  );
}
