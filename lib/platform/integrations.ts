import type { IntegrationSystem, SyncStep, WorkflowStep } from "@/lib/platform/types";
import { bookDemo, launchSandbox } from "@/lib/product/shared";

export const integrationsPageContent = {
  meta: {
    title: "Integrations",
    description:
      "Veridian connects with leading dental practice management systems — sync claims, eligibility, and payments without duplicate entry.",
  },
  hero: {
    headline: "Works with the PMS you already use.",
    subhead:
      "Connect once. Patient data, claims, and payment status stay in sync — no re-keying between systems.",
    cta: bookDemo,
  },
  systems: [
    { id: "dentrix", name: "Dentrix", initials: "DX" },
    { id: "open-dental", name: "Open Dental", initials: "OD" },
    { id: "eaglesoft", name: "Eaglesoft", initials: "ES" },
    { id: "curve", name: "Curve Dental", initials: "CV" },
    { id: "denticon", name: "Denticon", initials: "DC" },
    { id: "softdent", name: "Softdent", initials: "SD" },
    { id: "practice-web", name: "Practice-Web", initials: "PW" },
    { id: "abeldent", name: "ABELDent", initials: "AB" },
  ] satisfies IntegrationSystem[],
  systemsNote:
    "Logo placeholders shown for design purposes. Confirm supported systems and integration scope during onboarding.",
  sync: {
    headline: "How syncing works",
    subhead:
      "A secure, one-time connection that keeps your billing data flowing in both directions.",
    steps: [
      {
        title: "Connect your PMS",
        description:
          "We work with your team to establish a secure link to your practice management system — typically during onboarding.",
      },
      {
        title: "Data flows automatically",
        description:
          "Patient demographics, insurance details, and treatment records sync to Veridian. No duplicate entry on your end.",
      },
      {
        title: "Billing actions post back",
        description:
          "Claim statuses, payments, and eligibility results update in your PMS so your front desk always sees current information.",
      },
    ] satisfies SyncStep[],
  },
  closingCta: {
    headline: "Don't see your PMS?",
    subhead:
      "We integrate with most major dental systems. Ask us about yours during a demo.",
    primary: bookDemo,
    secondary: launchSandbox,
  },
} as const;

export const howItWorksPageContent = {
  meta: {
    title: "How It Works",
    description:
      "See the full Veridian billing workflow — from PMS connection to collections and reporting.",
  },
  hero: {
    headline: "From connect to collect — end to end.",
    subhead:
      "Scroll through each stage of the workflow and see exactly how Veridian handles billing for your practice.",
  },
  steps: [
    {
      id: "connect",
      number: "01",
      title: "Connect",
      description:
        "We link to your PMS — Dentrix, Open Dental, Eaglesoft, or others. Patient and insurance data syncs automatically.",
    },
    {
      id: "verify",
      number: "02",
      title: "Verify",
      description:
        "Benefits and eligibility are checked before the patient arrives. Coverage, deductibles, and remaining max — no payer phone calls.",
    },
    {
      id: "submit",
      number: "03",
      title: "Submit",
      description:
        "Claims are scrubbed for errors, corrected inline, and submitted clean. Every claim tracked from draft to paid.",
    },
    {
      id: "collect",
      number: "04",
      title: "Collect",
      description:
        "Patient balances are requested by text or email. Aging AR gets automated follow-up until every dollar is recovered.",
    },
    {
      id: "report",
      number: "05",
      title: "Report",
      description:
        "Collections, claim status, and AR aging roll up into a live dashboard — full visibility without spreadsheet gymnastics.",
    },
  ] satisfies WorkflowStep[],
  closingCta: {
    headline: "See it with your practice data.",
    subhead:
      "Book a demo and we'll walk through the full workflow using your PMS and payer mix.",
    primary: bookDemo,
    secondary: { label: "View pricing", href: "/pricing" },
  },
} as const;
