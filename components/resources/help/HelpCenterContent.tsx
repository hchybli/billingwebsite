"use client";

import { ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

import { useMotionSafe } from "@/hooks/use-motion-safe";
import { helpCategories, helpPageContent } from "@/lib/help";

export function HelpCenterContent() {
  const { heroContainer, heroItem, scrollReveal, scrollViewport } = useMotionSafe();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return helpCategories;

    return helpCategories
      .map((category) => ({
        ...category,
        items: category.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const resultCount = filteredCategories.reduce(
    (sum, category) => sum + category.items.length,
    0
  );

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
              {helpPageContent.hero.headline}
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-5 text-body sm:text-body-lg text-foreground-muted"
            >
              {helpPageContent.hero.subhead}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroItem}
            className="relative mx-auto mt-10 max-w-xl"
          >
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="form-input pl-11"
              aria-label="Search help articles"
            />
          </motion.div>
        </div>
      </section>

      <section aria-label="Help articles" className="section-shell section-padding">
        <div className="container-content max-w-3xl">
          {normalizedQuery ? (
            <motion.p
              initial="hidden"
              animate="visible"
              variants={scrollReveal}
              className="mb-8 text-body-sm text-foreground-muted"
            >
              {resultCount} {resultCount === 1 ? "result" : "results"} for &ldquo;{query}
              &rdquo;
            </motion.p>
          ) : null}

          {filteredCategories.length === 0 ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={scrollReveal}
              className="rounded-2xl border border-border bg-surface p-8 text-center"
            >
              <p className="text-body text-foreground-muted">
                No questions match your search. Try different keywords or{" "}
                <a href="/contact" className="font-medium text-primary hover:text-primary-hover">
                  contact us
                </a>
                .
              </p>
            </motion.div>
          ) : (
            <div className="space-y-12 sm:space-y-14">
              {filteredCategories.map((category) => (
                <motion.div
                  key={category.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={scrollViewport}
                  variants={scrollReveal}
                >
                  <h2 className="text-heading-sm tracking-[-0.02em]">{category.title}</h2>
                  <ul className="mt-6 list-none divide-y divide-border">
                    {category.items.map((item) => {
                      const isOpen = openId === item.id;

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : item.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-start justify-between gap-4 py-5 text-left sm:py-6"
                          >
                            <span className="text-base font-medium tracking-tight text-foreground">
                              {item.question}
                            </span>
                            <ChevronDown
                              className={`mt-0.5 h-5 w-5 shrink-0 text-foreground-subtle transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen ? (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.25,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <p className="pb-5 text-body-sm leading-relaxed text-foreground-muted sm:pb-6 sm:text-body">
                                  {item.answer}
                                </p>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
