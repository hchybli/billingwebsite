import type { ClaimStatus, ProgressStep } from "@/lib/demos/types";

export const claimPipelineSteps: ProgressStep[] = [
  { id: "draft", label: "Draft" },
  { id: "scrubbed", label: "Scrubbed" },
  { id: "submitted", label: "Sent" },
  { id: "paid", label: "Paid" },
];

export const claimListRows = [
  {
    id: "clm-4821",
    patient: "A. Brooks",
    procedure: "Crown #14",
    amount: "$1,240",
    active: true,
  },
  {
    id: "clm-4819",
    patient: "M. Chen",
    procedure: "Root canal",
    amount: "$980",
    active: false,
  },
  {
    id: "clm-4816",
    patient: "T. Walsh",
    procedure: "Cleaning",
    amount: "$320",
    active: false,
  },
] as const;

export function getClaimStatus(step: number): ClaimStatus | "Draft" {
  if (step <= 0) return "Draft";
  if (step === 1) return "Pending";
  if (step === 2) return "Submitted";
  return "Paid";
}

export const revenueBars = [
  { label: "Jan", value: 42 },
  { label: "Feb", value: 55 },
  { label: "Mar", value: 48 },
  { label: "Apr", value: 62 },
  { label: "May", value: 71 },
  { label: "Jun", value: 88 },
] as const;

export const revenueCollectedByStep = [620000, 710000, 790000, 847320];

export const arAgingByStep = [
  { label: "0–30 days", width: "52%" },
  { label: "31–60 days", width: "28%" },
  { label: "61–90 days", width: "14%" },
] as const;

export const arAgingFinal = [
  { label: "0–30 days", width: "68%" },
  { label: "31–60 days", width: "22%" },
  { label: "61–90 days", width: "10%" },
];

export const eligibilityPatient = {
  name: "R. Martinez",
  plan: "Delta Dental · PPO",
  memberId: "DDX-9284710",
};

export const paymentRequest = {
  patient: "J. Patterson",
  amount: 1240,
  method: "Text + email",
};

export type AgingBucket = {
  label: string;
  key: string;
};

export const arRecoveryBuckets: AgingBucket[] = [
  { label: "0–30 days", key: "b0" },
  { label: "31–60 days", key: "b1" },
  { label: "61–90 days", key: "b2" },
  { label: "90+ days", key: "b3" },
];

export const arRecoveryByStep = [
  {
    buckets: [42000, 28500, 18200, 12400],
    collected: 24000,
    followUp: null as string | null,
  },
  {
    buckets: [42000, 28500, 18200, 9200],
    collected: 27600,
    followUp: "Follow-up sent · 90+ day accounts",
  },
  {
    buckets: [42000, 28500, 14100, 6800],
    collected: 31400,
    followUp: "Follow-up sent · 61–90 day accounts",
  },
  {
    buckets: [42000, 22800, 11200, 4200],
    collected: 39200,
    followUp: "Follow-up sent · 31–60 day accounts",
  },
  {
    buckets: [38500, 19400, 8400, 2100],
    collected: 46800,
    followUp: "$8,400 recovered this cycle",
  },
];

export const scrubberFields = {
  patient: "Sarah M. Chen",
  procedure: "Posterior composite",
  code: { wrong: "D2392", correct: "D2391" },
  tooth: { wrong: "19", correct: "14" },
  fee: "$486",
};

export const integrationSystems = [
  { id: "dentrix", label: "Dentrix" },
  { id: "open-dental", label: "Open Dental" },
  { id: "eaglesoft", label: "Eaglesoft" },
] as const;

export function computeSavings(
  monthlyClaims: number,
  avgReimbursement: number,
  rejectionRate: number
) {
  const improvedRate = Math.max(rejectionRate * 0.38, 0.8);
  const claimsRejectedPerMonth = monthlyClaims * (rejectionRate / 100);
  const claimsRejectedImproved = monthlyClaims * (improvedRate / 100);
  const claimsRecoveredPerMonth = Math.max(
    claimsRejectedPerMonth - claimsRejectedImproved,
    0
  );
  const monthlyRevenueRecovered = claimsRecoveredPerMonth * avgReimbursement;
  const annualRevenueRecovered = monthlyRevenueRecovered * 12;
  const hoursSavedPerMonth = claimsRecoveredPerMonth * 0.22;
  const annualHoursSaved = hoursSavedPerMonth * 12;

  return {
    improvedRate,
    monthlyRevenueRecovered,
    annualRevenueRecovered,
    annualHoursSaved,
    claimsRecoveredPerMonth,
  };
}
