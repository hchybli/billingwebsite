export type HelpItem = {
  id: string;
  question: string;
  answer: string;
};

export type HelpCategory = {
  id: string;
  title: string;
  items: HelpItem[];
};

export const helpCategories: HelpCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    items: [
      {
        id: "gs-onboarding",
        question: "How long does onboarding take?",
        answer:
          "Most single-location practices are fully onboarded within 2–3 weeks. This includes PMS integration, payer enrollment verification, and a parallel billing period where we process claims alongside your existing workflow before full handoff.",
      },
      {
        id: "gs-pms",
        question: "Which practice management systems do you support?",
        answer:
          "We integrate with Dentrix, Open Dental, Eaglesoft, Curve Dental, Denticon, and others. Visit our Integrations page for the full list, or ask during your demo about your specific PMS.",
      },
      {
        id: "gs-data",
        question: "What access do you need to get started?",
        answer:
          "Typically we need read/write access to your PMS for claims and patient data, plus your payer list and fee schedules. We'll walk through exact requirements during onboarding — scoped to the minimum needed for billing operations.",
      },
      {
        id: "gs-transition",
        question: "Can we transition gradually or does it have to be all at once?",
        answer:
          "We recommend a parallel period where we process claims alongside your current process for 2–4 weeks. This lets us validate workflows before full handoff. Multi-location groups may phase by site.",
      },
    ],
  },
  {
    id: "billing",
    title: "Billing",
    items: [
      {
        id: "bill-denials",
        question: "How do you handle claim denials?",
        answer:
          "Every denial is categorized, worked, and resubmitted or appealed as appropriate. We don't stop at notification — we own follow-through until the claim is paid or definitively closed. You'll see denial status in your dashboard.",
      },
      {
        id: "bill-scrubbing",
        question: "What does claim scrubbing include?",
        answer:
          "We validate procedure codes against tooth numbers, check for missing fields, verify payer-specific requirements, and flag attachment or narrative gaps — all before submission. Corrections happen inline, not after a rejection.",
      },
      {
        id: "bill-eligibility",
        question: "Do you verify insurance eligibility?",
        answer:
          "Yes. Eligibility and benefits verification is included in all plans. We check coverage, remaining maximum, deductible status, and frequency limits before appointments — so your team knows what's covered before the patient arrives.",
      },
      {
        id: "bill-reporting",
        question: "How often will I receive billing reports?",
        answer:
          "Your dashboard updates daily. Account managers provide monthly performance summaries covering clean claim rate, collections, AR aging, and denial trends. DSO clients receive additional roll-up reporting.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        id: "pay-patient",
        question: "Do you handle patient collections?",
        answer:
          "Yes, on Growth and DSO plans. We send payment requests by text and email, support card-on-file, and follow up on aging patient balances with automated cadences until paid.",
      },
      {
        id: "pay-ar",
        question: "What's included in AR recovery?",
        answer:
          "We work insurance underpayments and patient balances in aging buckets — 30, 60, 90+ days. Follow-up cadences escalate appropriately, and recovered amounts post back to your PMS with full visibility in reporting.",
      },
      {
        id: "pay-methods",
        question: "What payment methods can patients use?",
        answer:
          "Patients can pay via secure links by credit/debit card. Card-on-file options are available for recurring balances. Payment confirmations sync back to your PMS automatically.",
      },
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    items: [
      {
        id: "int-sync",
        question: "How does data sync between my PMS and Veridian?",
        answer:
          "After a secure one-time connection, patient demographics, insurance details, and treatment records sync to Veridian automatically. Claim statuses, payments, and eligibility results post back to your PMS so your front desk always sees current information.",
      },
      {
        id: "int-duplicate",
        question: "Will my team need to enter data in two systems?",
        answer:
          "No. Your team continues working in your PMS as usual. Veridian reads treatment and patient data from your system and posts billing results back — no duplicate entry.",
      },
      {
        id: "int-new-pms",
        question: "What if we switch PMS providers later?",
        answer:
          "We support re-integration when you migrate systems. Let your account manager know as early as possible so we can plan the transition and avoid billing gaps during the switch.",
      },
    ],
  },
];

export const helpPageContent = {
  meta: {
    title: "Help Center",
    description:
      "Answers to common questions about Veridian billing, onboarding, payments, and integrations.",
  },
  hero: {
    headline: "How can we help?",
    subhead: "Search our FAQ or browse by category below.",
  },
} as const;
