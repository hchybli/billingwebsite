import type { ContactExpectation } from "@/lib/company/types";

export const pmsOptions = [
  { value: "", label: "Select your PMS" },
  { value: "dentrix", label: "Dentrix" },
  { value: "open-dental", label: "Open Dental" },
  { value: "eaglesoft", label: "Eaglesoft" },
  { value: "curve", label: "Curve Dental" },
  { value: "denticon", label: "Denticon" },
  { value: "softdent", label: "Softdent" },
  { value: "other", label: "Other" },
] as const;

export const locationOptions = [
  { value: "", label: "Select locations" },
  { value: "1", label: "1 location" },
  { value: "2-3", label: "2–3 locations" },
  { value: "4-10", label: "4–10 locations" },
  { value: "11+", label: "11+ locations" },
] as const;

export const contactPageContent = {
  meta: {
    title: "Contact",
    description:
      "Book a demo with Veridian — see how we handle dental billing for practices like yours.",
  },
  hero: {
    headline: "See Veridian with your practice in mind.",
    subhead:
      "Book a 30-minute demo. We'll walk through your workflow, answer your questions, and show you what clean billing looks like.",
  },
  expectations: [
    {
      title: "Tailored to your practice",
      description:
        "We ask about your PMS, payer mix, and volume so the demo reflects your reality — not a generic slide deck.",
    },
    {
      title: "No pressure, no jargon",
      description:
        "You'll talk to someone who understands dental billing, not a sales script. Ask anything.",
    },
    {
      title: "Clear next steps",
      description:
        "If we're a fit, we'll outline onboarding and pricing. If not, we'll tell you honestly.",
    },
  ] satisfies ContactExpectation[],
  testimonial: {
    quote:
      "The demo took twenty minutes and answered every question we'd been sitting on for months. We onboarded the following week.",
    name: "Dr. Sarah Chen",
    role: "Owner, Brightside Dental",
  },
  form: {
    title: "Request a demo",
    submitLabel: "Book my demo",
    successTitle: "You're on the list.",
    successMessage:
      "Thanks for reaching out. A member of our team will contact you within one business day to schedule your demo.",
    successAction: { label: "Back to home", href: "/" },
  },
} as const;
