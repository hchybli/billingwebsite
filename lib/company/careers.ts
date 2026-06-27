import type { OpenRole } from "@/lib/company/types";

export const careersPageContent = {
  meta: {
    title: "Careers",
    description:
      "Join Veridian and help fix dental billing for practices nationwide.",
  },
  hero: {
    headline: "Build billing that practices trust.",
    subhead:
      "We're a small, focused team solving a big problem in dental. If you care about accuracy, ownership, and making someone's day easier — you'll fit in here.",
  },
  culture: {
    headline: "How we work",
    items: [
      "Remote-friendly with a bias toward async, written communication",
      "Small teams with real ownership — no layers of approval for good ideas",
      "Dental billing expertise valued as much as engineering craft",
      "Transparent about what we're building and why it matters",
    ],
  },
  roles: [
    {
      id: "billing-ops",
      title: "Billing Operations Specialist",
      department: "Operations",
      location: "Remote · US",
      type: "Full-time",
      summary:
        "Handle day-to-day claim submission, denial follow-up, and payment posting for a portfolio of dental practices.",
      responsibilities: [
        "Scrub and submit dental claims across multiple PMS platforms",
        "Follow up on denials and resubmissions until resolved",
        "Verify eligibility and benefits before patient visits",
        "Communicate claim status updates to client practices",
      ],
    },
    {
      id: "client-success",
      title: "Client Success Manager",
      department: "Client Success",
      location: "Remote · US",
      type: "Full-time",
      summary:
        "Be the primary point of contact for a book of dental practices — ensuring onboarding, performance, and retention.",
      responsibilities: [
        "Lead onboarding for new practices and PMS integrations",
        "Review monthly performance metrics with practice owners",
        "Coordinate escalations between clients and billing operations",
        "Identify expansion opportunities within existing accounts",
      ],
    },
    {
      id: "rcm-analyst",
      title: "Revenue Cycle Analyst",
      department: "Operations",
      location: "Remote · US",
      type: "Full-time",
      summary:
        "Analyze claim and collection data to identify trends, improve processes, and reduce denial rates across the client base.",
      responsibilities: [
        "Monitor denial patterns and root-cause analysis by payer and procedure",
        "Build reporting dashboards for internal and client-facing use",
        "Recommend process improvements to billing operations",
        "Support DSO clients with multi-location roll-up reporting",
      ],
    },
    {
      id: "software-engineer",
      title: "Software Engineer",
      department: "Engineering",
      location: "Remote · US",
      type: "Full-time",
      summary:
        "Build and maintain the tools that power Veridian's billing operations — integrations, scrubbing, and client dashboards.",
      responsibilities: [
        "Develop and maintain PMS integrations (Dentrix, Open Dental, Eaglesoft)",
        "Build internal tools for claim scrubbing and workflow automation",
        "Collaborate with billing ops to translate real workflows into software",
        "Write clean, tested TypeScript across our Next.js stack",
      ],
    },
  ] satisfies OpenRole[],
  fallbackCta: {
    headline: "Don't see the right role?",
    subhead:
      "We're always interested in meeting talented people who care about dental billing. Send us a note and tell us what you'd bring to the team.",
    primary: { label: "Get in touch", href: "/contact" },
    secondary: { label: "About Veridian", href: "/about" },
  },
} as const;
