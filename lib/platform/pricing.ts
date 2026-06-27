import type { FaqItem, PricingTier } from "@/lib/platform/types";
import { bookDemo, contactSales, launchSandbox } from "@/lib/product/shared";

export const pricingPageContent = {
  meta: {
    title: "Pricing",
    description:
      "Simple, transparent pricing for dental billing — from solo practices to multi-location groups.",
  },
  hero: {
    headline: "Pricing that scales with your practice.",
    subhead:
      "Every plan includes claims management, eligibility verification, and dedicated support. Choose the tier that fits — or talk to us about a custom arrangement.",
    placeholderNote:
      "Placeholder pricing shown below. Final rates will be confirmed during your demo.",
  },
  tiers: [
    {
      id: "essentials",
      name: "Essentials",
      description: "For solo and small private practices getting billing off their plate.",
      price: "$1,200",
      priceNote: "per month · placeholder",
      features: [
        "Claims scrubbing & submission",
        "Insurance eligibility checks",
        "Denial follow-up & resubmission",
        "Monthly performance summary",
        "Email support",
      ],
      cta: bookDemo,
    },
    {
      id: "growth",
      name: "Growth",
      description: "For growing practices that need full-cycle billing and patient collections.",
      price: "$2,400",
      priceNote: "per month · placeholder",
      recommended: true,
      features: [
        "Everything in Essentials",
        "Patient payment requests & card-on-file",
        "AR recovery & aging follow-up",
        "Real-time reporting dashboard",
        "Priority support & dedicated account manager",
      ],
      cta: bookDemo,
    },
    {
      id: "dso",
      name: "DSO / Custom",
      description: "For groups and DSOs that need multi-location billing and custom workflows.",
      price: "Custom",
      priceNote: "tailored to your network · placeholder",
      features: [
        "Everything in Growth",
        "Multi-location roll-up reporting",
        "Per-site and network-wide SLAs",
        "Custom integrations & onboarding",
        "Executive reporting & dedicated team",
      ],
      cta: contactSales,
    },
  ] satisfies PricingTier[],
  faq: [
    {
      question: "Is there a setup fee?",
      answer:
        "No setup fee for Essentials or Growth plans. Custom DSO engagements may include onboarding scoped to your network size — we'll outline everything during your demo.",
    },
    {
      question: "Can I switch plans as my practice grows?",
      answer:
        "Yes. Most practices start on Essentials or Growth and move up as they add locations or providers. Plan changes take effect at the start of your next billing cycle.",
    },
    {
      question: "What's included in every plan?",
      answer:
        "All plans include claims scrubbing, submission, denial follow-up, eligibility verification, and access to your dedicated billing team. Higher tiers add patient collections, AR recovery, and advanced reporting.",
    },
    {
      question: "How is pricing calculated for groups?",
      answer:
        "DSO and multi-location pricing is based on the number of locations, monthly claim volume, and services required. We'll build a custom proposal after understanding your network.",
    },
    {
      question: "Do you require a long-term contract?",
      answer:
        "Essentials and Growth are month-to-month after an initial onboarding period. Custom arrangements typically include a service agreement — terms are discussed during sales conversations.",
    },
  ] satisfies FaqItem[],
  closingCta: {
    headline: "Not sure which plan fits?",
    subhead:
      "Walk through your practice with our team — we'll recommend the right tier and show you the ROI.",
    primary: bookDemo,
    secondary: launchSandbox,
  },
} as const;
