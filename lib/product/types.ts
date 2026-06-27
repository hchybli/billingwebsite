import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type ProductCta = {
  label: string;
  href: string;
};

export type ProductBenefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ProductDeepDive = {
  headline: string;
  body: string;
  visual: ReactNode;
  reversed?: boolean;
};

export type ProductWorkflowStep = {
  title: string;
  description: string;
};

export type ProductPageContent = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subhead: string;
    cta: ProductCta;
    demo: ReactNode;
  };
  highlightStat?: {
    value: string;
    label: string;
  };
  benefits: ProductBenefit[];
  deepDives: ProductDeepDive[];
  workflow: {
    headline: string;
    subhead?: string;
    steps: ProductWorkflowStep[];
  };
  closingCta: {
    headline: string;
    subhead: string;
    primary: ProductCta;
    secondary: ProductCta;
  };
  sandboxHash?: string;
};
