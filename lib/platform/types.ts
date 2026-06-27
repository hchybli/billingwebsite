export type PlatformCta = {
  label: string;
  href: string;
};

export type PricingTier = {
  id: string;
  name: string;
  description: string;
  price: string;
  priceNote: string;
  recommended?: boolean;
  features: string[];
  cta: PlatformCta;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SecurityCard = {
  title: string;
  description: string;
};

export type IntegrationSystem = {
  id: string;
  name: string;
  initials: string;
};

export type WorkflowStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export type SyncStep = {
  title: string;
  description: string;
};
