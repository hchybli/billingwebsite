import { conversionTiers } from "@/lib/content";

export const heroContent = {
  headline: "Dental billing, finally simple.",
  subhead:
    "We handle your claims, insurance, and collections so your practice gets paid faster — without the busywork.",
  secondaryLink: conversionTiers.playground,
} as const;

export const dashboardMock = {
  collectedLabel: "Collected this month",
  collectedAmount: "$847,320",
  collectedChange: "+12.4%",
  claims: [
    {
      patient: "Sarah M.",
      procedure: "Crown #14",
      amount: "$1,240",
      status: "Paid" as const,
    },
    {
      patient: "James K.",
      procedure: "Root canal",
      amount: "$980",
      status: "Pending" as const,
    },
    {
      patient: "Elena R.",
      procedure: "Implant consult",
      amount: "$2,150",
      status: "Submitted" as const,
    },
    {
      patient: "David L.",
      procedure: "Cleaning + exam",
      amount: "$320",
      status: "Paid" as const,
    },
  ],
} as const;
