"use client";

import { useEffect, useState, type RefObject } from "react";

type UseInViewOptions = {
  rootMargin?: string;
  threshold?: number;
  /** Start as in-view (default false) */
  initial?: boolean;
};

export function useInView(
  ref: RefObject<Element | null | undefined>,
  { rootMargin = "0px", threshold = 0.1, initial = false }: UseInViewOptions = {}
) {
  const [isInView, setIsInView] = useState(initial);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin, threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return isInView;
}
