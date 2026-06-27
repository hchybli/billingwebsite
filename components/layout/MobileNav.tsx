"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { useMotionSafe } from "@/hooks/use-motion-safe";
import {
  mobileAccordionSections,
  mobileDirectLinks,
  type NavDropdown as NavDropdownType,
} from "@/lib/navigation";
import { headerActions } from "@/lib/site";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

function MobileAccordionSection({
  menu,
  onClose,
  index,
}: {
  menu: NavDropdownType;
  onClose: () => void;
  index: number;
}) {
  const { mobileMenuItem } = useMotionSafe();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.li
      custom={index}
      initial="closed"
      animate="open"
      exit="closed"
      variants={mobileMenuItem}
      className="border-b border-border last:border-b-0"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between px-2 py-3.5 text-lg font-medium tracking-tight text-foreground"
      >
        {menu.label}
        <ChevronDown
          className={`h-5 w-5 text-foreground-subtle transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden pb-3"
          >
            {menu.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                >
                  <span className="text-base font-medium text-foreground">
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="mt-0.5 block text-body-sm text-foreground-muted">
                      {item.description}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </motion.li>
  );
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const { mobileMenuPanel, mobileMenuItem } = useMotionSafe();

  const directLinkOffset = mobileAccordionSections.length;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-foreground/5 backdrop-blur-[2px] lg:hidden"
            onClick={onClose}
          />

          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuPanel}
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-border bg-background px-5 pb-10 pt-4 shadow-[0_24px_48px_-12px_rgba(26,26,26,0.08)] sm:px-6 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {mobileAccordionSections.map((section, index) => (
                  <MobileAccordionSection
                    key={section.id}
                    menu={section}
                    onClose={onClose}
                    index={index}
                  />
                ))}

                {mobileDirectLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    custom={directLinkOffset + index}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={mobileMenuItem}
                    className="border-b border-border last:border-b-0"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block px-2 py-3.5 text-lg font-medium tracking-tight text-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              custom={directLinkOffset + mobileDirectLinks.length}
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuItem}
              className="mt-6 flex flex-col gap-3 border-t border-border pt-6"
            >
              <Button
                variant="primary"
                href={headerActions.cta.href}
                onClick={onClose}
                className="w-full"
              >
                {headerActions.cta.label}
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
