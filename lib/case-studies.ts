export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudyQuote = {
  text: string;
  name: string;
  role: string;
};

export type CaseStudyDemoId =
  | "claim-lifecycle"
  | "revenue-dashboard"
  | "claim-scrubber"
  | "payment-request";

export type CaseStudy = {
  slug: string;
  title: string;
  practice: string;
  segment: string;
  excerpt: string;
  headlineStat: string;
  headlineStatLabel: string;
  stats: CaseStudyStat[];
  challenge: string[];
  solution: string[];
  results: string[];
  quote: CaseStudyQuote;
  demoId: CaseStudyDemoId;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "brightside-dental",
    title: "Brightside Dental cut denials and accelerated collections",
    practice: "Brightside Dental",
    segment: "Solo practice · General dentistry",
    excerpt:
      "A single-location practice replaced after-hours billing with Veridian — and saw collections jump within the first quarter.",
    headlineStat: "+32%",
    headlineStatLabel: "collections in 90 days",
    stats: [
      { value: "52%", label: "reduction in denial rate" },
      { value: "18-day", label: "improvement in avg. reimbursement" },
      { value: "12 hrs", label: "staff time saved per week" },
    ],
    challenge: [
      "Dr. Chen and a two-person front desk team handled billing between patients — claims went out late, and denials piled up unchecked.",
      "No visibility into AR aging until month-end, when surprises were already baked in.",
      "Patient balances lingered because follow-up was inconsistent.",
    ],
    solution: [
      "Veridian integrated with Open Dental and took over claims scrubbing, submission, and denial follow-up end to end.",
      "Eligibility checks ran automatically before every hygiene and restorative appointment.",
      "Automated patient payment requests went out for balances over 30 days.",
    ],
    results: [
      "Clean claim rate reached 97% within 60 days of onboarding.",
      "Collections increased 32% in the first 90 days, driven by fewer denials and faster patient payments.",
      "Front desk staff redirected 12 hours per week from billing calls to patient experience.",
    ],
    quote: {
      text: "We cut our denial rate in half within the first quarter. My front desk finally has time to focus on patients instead of insurance calls.",
      name: "Dr. Sarah Chen",
      role: "Owner, Brightside Dental",
    },
    demoId: "revenue-dashboard",
  },
  {
    slug: "summit-dental-group",
    title: "Summit Dental Group unified billing across 12 locations",
    practice: "Summit Dental Group",
    segment: "DSO · 12 locations",
    excerpt:
      "A multi-location group standardized claims workflows and cut network-wide denials by 40%.",
    headlineStat: "40%",
    headlineStatLabel: "fewer denials network-wide",
    stats: [
      { value: "12", label: "locations on one workflow" },
      { value: "96%", label: "clean claim rate" },
      { value: "$1.2M", label: "additional collections / year" },
    ],
    challenge: [
      "Each acquired location ran billing differently — some in-house, some with local vendors.",
      "Leadership had no real-time view of collections or denial rates by site.",
      "Denial spikes at specific locations went unnoticed until quarterly reviews.",
    ],
    solution: [
      "Veridian onboarded all 12 locations onto a single claims workflow with standardized scrubbing rules.",
      "PMS integrations covered Dentrix and Open Dental across the portfolio.",
      "Executive dashboard provided roll-up reporting with per-location drill-down.",
    ],
    results: [
      "Network-wide denial rate dropped 40% in the first six months.",
      "Leadership gained weekly visibility into collections and AR by location.",
      "Estimated $1.2M in additional annual collections from reduced denials and faster follow-up.",
    ],
    quote: {
      text: "We went from five different billing processes to one. Leadership finally has a single view of collections across all twelve locations.",
      name: "Rachel Whitmore",
      role: "VP of Revenue Cycle, Summit Dental Group",
    },
    demoId: "claim-lifecycle",
  },
  {
    slug: "northside-orthodontics",
    title: "Northside Orthodontics doubled first-pass claim acceptance",
    practice: "Northside Orthodontics",
    segment: "Specialty · Orthodontics",
    excerpt:
      "Complex ortho claims with attachments went from a 50% denial rate to the practice's best first-pass acceptance ever.",
    headlineStat: "2×",
    headlineStatLabel: "first-pass acceptance rate",
    stats: [
      { value: "50% → 94%", label: "first-pass acceptance" },
      { value: "3", label: "providers supported" },
      { value: "28-day", label: "faster avg. reimbursement" },
    ],
    challenge: [
      "Ortho claims require attachments, narratives, and specialty codes that general billers routinely miss.",
      "Nearly half of submissions came back denied — often for missing X-rays or incorrect modifiers.",
      "The clinical team spent hours re-documenting instead of treating.",
    ],
    solution: [
      "Veridian assigned specialty-trained billers who know ortho payer requirements.",
      "Claim scrubber validated attachments and codes before every submission.",
      "Denial follow-up included payer-specific resubmission workflows.",
    ],
    results: [
      "First-pass acceptance rate doubled — from roughly 50% to 94%.",
      "Average reimbursement time dropped by 28 days.",
      "Clinical staff reclaimed time previously spent on documentation corrections.",
    ],
    quote: {
      text: "Ortho claims with attachments used to come back denied half the time. Our first-pass acceptance rate is the best it's ever been.",
      name: "Dr. Amanda Kessler",
      role: "Clinical Director, Northside Orthodontics",
    },
    demoId: "claim-scrubber",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getOtherCaseStudies(slug: string, limit = 2): CaseStudy[] {
  return caseStudies.filter((study) => study.slug !== slug).slice(0, limit);
}
