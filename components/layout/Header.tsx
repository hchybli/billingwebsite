"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { MobileNav } from "@/components/layout/MobileNav";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Button } from "@/components/ui/Button";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import { headerBackdrop } from "@/lib/motion";
import { headerActions, siteConfig } from "@/lib/site";

function MenuToggle({
  open,
  onToggle,
  reduced,
}: {
  open: boolean;
  onToggle: () => void;
  reduced: boolean;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls="mobile-navigation"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
      className="relative z-50 flex h-10 w-10 items-center justify-center rounded-button text-foreground transition-colors hover:bg-surface lg:hidden"
    >
      <span className="flex h-3.5 w-5 flex-col justify-between">
        <motion.span
          aria-hidden
          className="block h-px w-full origin-center bg-foreground"
          animate={
            reduced
              ? { rotate: 0, y: 0 }
              : open
                ? { rotate: 45, y: 6.5 }
                : { rotate: 0, y: 0 }
          }
          transition={{ duration: reduced ? 0 : 0.28 }}
        />
        <motion.span
          aria-hidden
          className="block h-px w-full bg-foreground"
          animate={
            reduced
              ? { opacity: 1 }
              : open
                ? { opacity: 0 }
                : { opacity: 1 }
          }
          transition={{ duration: reduced ? 0 : 0.15 }}
        />
        <motion.span
          aria-hidden
          className="block h-px w-full origin-center bg-foreground"
          animate={
            reduced
              ? { rotate: 0, y: 0 }
              : open
                ? { rotate: -45, y: -6.5 }
                : { rotate: 0, y: 0 }
          }
          transition={{ duration: reduced ? 0 : 0.28 }}
        />
      </span>
    </button>
  );
}

export function Header() {
  const { reduced, headerBackdropTransition } = useMotionSafe();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        initial={false}
        animate={scrolled ? "scrolled" : "rest"}
        variants={headerBackdrop}
        transition={headerBackdropTransition}
        className="sticky top-0 z-50 border-b"
        style={{
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        }}
      >
        <div className="container-content relative flex h-16 min-w-0 items-center lg:h-[4.5rem]">
          <Link
            href="/"
            className="wordmark relative z-50 shrink-0"
            style={{ viewTransitionName: "site-logo" }}
          >
            {siteConfig.name}
          </Link>

          <DesktopNav />

          <div className="relative z-50 ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
            <Button
              variant="primary"
              href={headerActions.cta.href}
              className="hidden sm:inline-flex"
            >
              {headerActions.cta.label}
            </Button>
            <MenuToggle
              open={mobileOpen}
              onToggle={() => setMobileOpen((prev) => !prev)}
              reduced={reduced}
            />
          </div>
        </div>
      </motion.header>

      <MobileNav open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
