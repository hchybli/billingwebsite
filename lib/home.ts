export const trustBarContent = {
  label: "Trusted by dental practices nationwide",
  partners: [
    { name: "Bright Smile Dental", initials: "BS" },
    { name: "Northside Orthodontics", initials: "NO" },
    { name: "Cedar Park Family", initials: "CP" },
    { name: "Lakeside Oral Surgery", initials: "LO" },
    { name: "Summit Dental Group", initials: "SD" },
    { name: "Harbor View Dentistry", initials: "HV" },
  ],
} as const;

export const valuePropContent = {
  headline: "Billing's been a burden. Now it's handled.",
  body: "Your team shouldn't spend hours on hold with insurers or chasing down denials. We take ownership of the full revenue cycle — so you can focus on patients, not paperwork.",
} as const;

/** // PLACEHOLDER — illustrative live recovery events */
export const liveRecoveryTickerEvents = [
  {
    id: "1",
    amount: "$1,240",
    action: "recovered · crown claim paid",
    practice: "Brightside Dental",
  },
  {
    id: "2",
    amount: "$980",
    action: "collected · patient balance",
    practice: "Summit – Westside",
  },
  {
    id: "3",
    amount: "$2,150",
    action: "recovered · aging AR bucket",
    practice: "Harbor View Dentistry",
  },
  {
    id: "4",
    amount: "$640",
    action: "verified · eligibility cleared",
    practice: "Northside Orthodontics",
  },
] as const;

export const homeInteractiveContent = {
  savingsSection: {
    headline: "See what cleaner billing is worth",
    subhead: "Slide your numbers — estimate recovered revenue and hours saved per year.",
  },
} as const;

/** // PLACEHOLDER — replace with verified customer metrics */
export const statsContent = [
  { value: "98%", label: "clean claim rate" },
  { value: "21-day", label: "faster collections" },
  { value: "$0", label: "setup fee" },
  { value: "96.8%", label: "net collection rate" },
] as const;

export const testimonialsContent = [
  {
    quote:
      "We cut our denial rate in half within the first quarter. My front desk finally has time to focus on patients instead of insurance calls.",
    name: "Dr. Sarah Chen",
    practice: "Brightside Dental",
  },
  {
    quote:
      "Veridian feels like having a billing department that actually understands dental. Reimbursements come in faster and the reporting is always clear.",
    name: "Dr. James Okonkwo",
    practice: "Lakeview Family Dentistry",
  },
  {
    quote:
      "The transition was straightforward. Within a month we had full visibility into our AR — something we'd never had with our old process.",
    name: "Dr. Elena Ruiz",
    practice: "North Park Orthodontics",
  },
] as const;

export const howItWorksContent = {
  headline: "How it works",
  steps: [
    {
      number: "01",
      title: "Connect your practice",
      description: "Share your PMS access and payer list — we handle the rest.",
      icon: "link" as const,
    },
    {
      number: "02",
      title: "We handle billing",
      description: "Claims, verification, follow-ups, and collections — end to end.",
      icon: "clipboard" as const,
    },
    {
      number: "03",
      title: "You get paid",
      description: "Reimbursements land faster with clear reporting every step.",
      icon: "wallet" as const,
    },
  ],
} as const;
