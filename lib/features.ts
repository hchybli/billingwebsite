export type FeatureVisualId =
  | "claims"
  | "payments"
  | "eligibility"
  | "reporting";

export type Feature = {
  id: string;
  headline: string;
  body: string;
  visualId: FeatureVisualId;
  reversed: boolean;
};

export const features: Feature[] = [
  {
    id: "claims",
    headline: "Claims, submitted clean the first time",
    body: "Every claim is scrubbed for coding errors and missing fields before it leaves your practice — cutting rejections and costly resubmissions.",
    visualId: "claims",
    reversed: false,
  },
  {
    id: "payments",
    headline: "Get paid faster",
    body: "We follow up on outstanding claims and accelerate collections, so reimbursements land in your account weeks sooner — not months.",
    visualId: "payments",
    reversed: true,
  },
  {
    id: "eligibility",
    headline: "Insurance verification, done for you",
    body: "Our team confirms eligibility and benefits before appointments, so your front desk never has to chase down coverage details again.",
    visualId: "eligibility",
    reversed: false,
  },
  {
    id: "reporting",
    headline: "Your numbers, always clear",
    body: "Real-time reporting on collections, denials, and AR aging — so you always know exactly where your revenue stands.",
    visualId: "reporting",
    reversed: true,
  },
];
