"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import type { NavDropdown as NavDropdownType } from "@/lib/navigation";

type NavDropdownProps = {
  menu: NavDropdownType;
};

export function NavDropdown({ menu }: NavDropdownProps) {
  const { reduced } = useMotionSafe();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const links = panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
    links?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (!links?.length) return;

      const currentIndex = Array.from(links).findIndex(
        (link) => link === document.activeElement
      );

      if (event.key === "ArrowDown") {
        event.preventDefault();
        const next = currentIndex < links.length - 1 ? currentIndex + 1 : 0;
        links[next]?.focus();
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        const prev = currentIndex > 0 ? currentIndex - 1 : links.length - 1;
        links[prev]?.focus();
      }

      if (event.key === "Home") {
        event.preventDefault();
        links[0]?.focus();
      }

      if (event.key === "End") {
        event.preventDefault();
        links[links.length - 1]?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        close();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, close]);

  return (
    <li ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="nav-link inline-flex items-center gap-1 py-1"
      >
        {menu.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="region"
            aria-label={`${menu.label} menu`}
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[min(100vw-2rem,22rem)] -translate-x-1/2 rounded-2xl border border-border bg-surface p-2 shadow-[0_24px_48px_-24px_rgba(26,26,26,0.14)] xl:w-[24rem]"
          >
            <ul className="list-none">
              {menu.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block rounded-xl px-4 py-3 transition-colors hover:bg-background"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    {item.description ? (
                      <span className="mt-0.5 block text-caption leading-relaxed text-foreground-muted">
                        {item.description}
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
