import type { ReactNode } from "react";

export type SolutionCta = {
  label: string;
  href: string;
};

export type SolutionBlock = {
  headline: string;
  body: string;
  visual: ReactNode;
  reversed?: boolean;
};

export type SolutionTestimonial = {
  quote: string;
  name: string;
  role: string;
  isPlaceholder?: boolean;
};

export type SolutionsPageContent = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    audienceLabel: string;
    headline: string;
    subhead: string;
    cta: SolutionCta;
    demo: ReactNode;
  };
  highlightStat?: {
    value: string;
    label: string;
  };
  challenges: {
    headline: string;
    items: string[];
  };
  howWeSolve: {
    headline: string;
    subhead?: string;
    sections: SolutionBlock[];
  };
  testimonial: SolutionTestimonial;
  closingCta: {
    headline: string;
    subhead: string;
    primary: SolutionCta;
    secondary: SolutionCta;
  };
  analyzerBand?: {
    useCalculator?: boolean;
    demo?: ReactNode;
  };
};
