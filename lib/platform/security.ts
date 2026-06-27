import type { SecurityCard } from "@/lib/platform/types";
import { bookDemo } from "@/lib/product/shared";

export const securityPageContent = {
  meta: {
    title: "Security & Compliance",
    description:
      "How Veridian approaches data protection, access control, and HIPAA-conscious billing operations.",
  },
  hero: {
    headline: "Built for practices that take data seriously.",
    subhead:
      "We handle sensitive patient and financial data every day. Our infrastructure and processes are designed with healthcare privacy requirements in mind.",
  },
  disclaimer: {
    title: "Placeholder content",
    body: "The information on this page uses cautious, illustrative language for design purposes. Verified compliance details, certifications, audit reports, and legal attestations will be inserted before publication. Nothing here should be treated as a formal compliance claim.",
  },
  cards: [
    {
      title: "HIPAA-conscious handling",
      description:
        "Patient data is processed only as needed for billing operations. We aim to follow HIPAA-aligned practices for PHI access, storage, and transmission — with policies reviewed regularly.",
    },
    {
      title: "Encryption in transit & at rest",
      description:
        "Data moving between your systems and ours is intended to be protected using industry-standard encryption. Stored records are designed to be encrypted at rest within our infrastructure.",
    },
    {
      title: "Role-based access controls",
      description:
        "Team members receive access scoped to their role. Administrative privileges are limited, logged, and reviewed on a recurring basis.",
    },
    {
      title: "Audit logging",
      description:
        "System access and key billing actions are designed to be logged to support internal review, incident response, and accountability.",
    },
    {
      title: "Vendor & subprocessors",
      description:
        "Third-party services used in our stack are evaluated for security posture. Business associate agreements are intended to be in place where PHI is involved.",
    },
    {
      title: "Uptime & reliability",
      description:
        "Our platform is built for operational continuity. We monitor core services and maintain procedures aimed at minimizing disruption to billing workflows.",
    },
  ] satisfies SecurityCard[],
  practices: {
    headline: "Operational practices",
    items: [
      "Background checks for team members with PHI access",
      "Security awareness training on a recurring schedule",
      "Documented incident response procedures",
      "Regular review of access permissions and integrations",
      "Secure disposal of data when retention periods end",
    ],
  },
  closingNote:
    "For specific questions about our security posture, data handling practices, or compliance documentation, contact our team. We can share applicable materials under NDA where appropriate.",
  closingCta: {
    headline: "Questions about security?",
    subhead:
      "We're happy to walk through our approach with your compliance team or IT lead.",
    primary: bookDemo,
    secondary: { label: "Explore the playground", href: "/playground" },
  },
} as const;
