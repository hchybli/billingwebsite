/**
 * Editable marketing copy for product pages.
 * Demo components are wired in lib/product/*.tsx — text lives here.
 */

export const conversionTiers = {
  demo: { label: "Book a demo", href: "/contact" },
  sandbox: { label: "Launch the sandbox", href: "/sandbox" },
  analyzer: { label: "Get my revenue analysis", href: "/revenue-analyzer" },
  playground: { label: "Explore the playground", href: "/playground" },
} as const;

/** // PLACEHOLDER — replace with verified customer metrics */
export const claimsPerformanceStats = {
  before: {
    rejectionRate: 6.2,
    resubmissions: 41,
    daysToPay: 34,
  },
  after: {
    rejectionRate: 0.8,
    resubmissions: 8,
    daysToPay: 19,
  },
} as const;

/** // PLACEHOLDER — replace with verified customer metrics */
export const productHighlightStats = {
  claims: {
    value: "87%",
    label: "fewer claim rejections",
  },
  eligibility: {
    value: "<30s",
    label: "avg. verification time",
  },
  payments: {
    value: "2.4×",
    label: "faster patient collections",
  },
  arRecovery: {
    value: "$48K",
    label: "avg. recovered in 90 days",
  },
  reporting: {
    value: "Daily",
    label: "dashboard refresh",
  },
} as const;

export type ProductContentKey =
  | "claims"
  | "eligibility"
  | "payments"
  | "arRecovery"
  | "reporting";

type ProductBenefitCopy = {
  title: string;
  description: string;
};

type ProductDeepDiveCopy = {
  headline: string;
  body: string;
  reversed?: boolean;
};

type ProductWorkflowCopy = {
  headline: string;
  subhead: string;
  steps: { title: string; description: string }[];
};

type ProductClosingCtaCopy = {
  headline: string;
  subhead: string;
  primaryTier: keyof typeof conversionTiers;
  secondaryTier: keyof typeof conversionTiers;
};

export type ProductPageCopy = {
  meta: { title: string; description: string };
  hero: { headline: string; subhead: string; ctaTier: keyof typeof conversionTiers };
  benefits: ProductBenefitCopy[];
  deepDives: ProductDeepDiveCopy[];
  workflow: ProductWorkflowCopy;
  closingCta: ProductClosingCtaCopy;
  highlightStat: (typeof productHighlightStats)[ProductContentKey];
};

export const productPages: Record<ProductContentKey, ProductPageCopy> = {
  claims: {
    meta: {
      title: "Claims Management",
      description:
        "Submit clean dental claims the first time. Fewer rejections, faster reimbursement, and less staff busywork with Veridian.",
    },
    hero: {
      headline: "Claims that get paid the first time.",
      subhead:
        "Scrubbed, submitted, and tracked — so your team stops reworking denials.",
      ctaTier: "demo",
    },
    benefits: [
      {
        title: "Fewer rejections",
        description:
          "Coding errors and missing fields are caught before a claim ever leaves your practice.",
      },
      {
        title: "Faster submission",
        description:
          "Claims move from your PMS to payers without bottlenecks or manual handoffs.",
      },
      {
        title: "Less staff busywork",
        description:
          "Your front desk gets hours back — no chasing resubmissions or payer hold times.",
      },
    ],
    deepDives: [
      {
        headline: "Clean the first time.",
        body: "Our scrubber catches mismatched codes and missing details inline — before a rejection hits your inbox.",
        reversed: false,
      },
      {
        headline: "Rejections drop. Revenue follows.",
        body: "Practices on Veridian see lower rejection rates and fewer costly resubmission cycles — with metrics you can track.",
        reversed: true,
      },
    ],
    workflow: {
      headline: "How it fits your workflow",
      subhead:
        "Your team keeps using the PMS. We handle everything after the appointment.",
      steps: [
        {
          title: "Claim captured in your PMS",
          description:
            "Treatment data flows from Dentrix, Open Dental, or Eaglesoft automatically.",
        },
        {
          title: "Veridian scrubs and submits",
          description: "We validate, fix errors, and send clean claims to the payer.",
        },
        {
          title: "Payment tracked to deposit",
          description:
            "Status updates and reimbursements post back — visible in your dashboard.",
        },
      ],
    },
    closingCta: {
      headline: "Ready to stop fighting denials?",
      subhead:
        "See how Veridian keeps claims clean from day one — with a team that owns the follow-through.",
      primaryTier: "demo",
      secondaryTier: "sandbox",
    },
    highlightStat: productHighlightStats.claims,
  },

  eligibility: {
    meta: {
      title: "Insurance Verification",
      description:
        "Real-time dental insurance eligibility and benefits verification — no more phone calls to payers.",
    },
    hero: {
      headline: "Benefits verified before the patient sits down.",
      subhead:
        "Real-time eligibility checks — so your front desk stops calling payers on hold.",
      ctaTier: "sandbox",
    },
    benefits: [
      {
        title: "No payer phone calls",
        description:
          "Coverage, deductibles, and remaining max — pulled automatically before every visit.",
      },
      {
        title: "Instant verification",
        description:
          "Benefit details populate in seconds, not the 20-minute hold queue.",
      },
      {
        title: "Fewer surprises at checkout",
        description:
          "Your team knows what's covered before treatment — and so does the patient.",
      },
    ],
    deepDives: [
      {
        headline: "Connected to your PMS.",
        body: "Patient and insurance data syncs from Dentrix, Open Dental, or Eaglesoft — no duplicate entry.",
        reversed: false,
      },
      {
        headline: "Verified claims move faster.",
        body: "Once benefits are confirmed, claims scrub clean and submit without eligibility-related denials.",
        reversed: true,
      },
    ],
    workflow: {
      headline: "How it fits your workflow",
      subhead:
        "Verification runs before the appointment — your team just reviews the results.",
      steps: [
        {
          title: "Appointment scheduled",
          description:
            "Veridian pulls the patient record and payer details from your PMS.",
        },
        {
          title: "Benefits verified",
          description:
            "Coverage breakdown, deductible status, and remaining max — ready for your team.",
        },
        {
          title: "Front desk stays focused",
          description:
            "No hold times. Accurate estimates. Claims go out with clean eligibility.",
        },
      ],
    },
    closingCta: {
      headline: "Ready to hang up on hold times?",
      subhead:
        "Try the eligibility demo live — then see how it fits your front desk workflow.",
      primaryTier: "sandbox",
      secondaryTier: "demo",
    },
    highlightStat: productHighlightStats.eligibility,
  },

  payments: {
    meta: {
      title: "Patient Payments & Collections",
      description:
        "Text and email payment requests, card-on-file, and faster patient collections for dental practices.",
    },
    hero: {
      headline: "Get paid without the awkward conversation.",
      subhead:
        "Payment links by text and email — patients pay in one tap, balances update instantly.",
      ctaTier: "demo",
    },
    benefits: [
      {
        title: "Text & email requests",
        description:
          "Send secure payment links automatically — no manual invoicing or phone tag.",
      },
      {
        title: "Card on file",
        description:
          "Store payment methods safely so repeat visits and plans collect without friction.",
      },
      {
        title: "Faster collections",
        description:
          "Outstanding balances shrink when paying is easy — for patients and your team.",
      },
    ],
    deepDives: [
      {
        headline: "Recover aging balances too.",
        body: "Automated follow-ups on overdue AR work alongside patient pay — money comes back without extra staff hours.",
        reversed: false,
      },
      {
        headline: "Every dollar tracked.",
        body: "See patient payments and insurance deposits in one dashboard — collected today, outstanding AR, and trends.",
        reversed: true,
      },
    ],
    workflow: {
      headline: "How it fits your workflow",
      subhead:
        "Balances post from your PMS. Veridian handles the outreach and reconciliation.",
      steps: [
        {
          title: "Balance identified",
          description:
            "Patient responsibility posts after the visit or from an aging report.",
        },
        {
          title: "Request sent automatically",
          description:
            "A branded text or email with a secure pay link goes out — no staff action needed.",
        },
        {
          title: "Ledger updates live",
          description:
            "Payment posts back to your system. Outstanding AR drops. Your team moves on.",
        },
      ],
    },
    closingCta: {
      headline: "Ready to collect with less effort?",
      subhead:
        "Book a walkthrough — or estimate what faster collections could mean for your practice.",
      primaryTier: "demo",
      secondaryTier: "analyzer",
    },
    highlightStat: productHighlightStats.payments,
  },

  arRecovery: {
    meta: {
      title: "AR Recovery",
      description:
        "Automated follow-up on aging dental accounts receivable — recover money your practice is owed.",
    },
    hero: {
      headline: "Recover the revenue already on your books.",
      subhead:
        "Automated follow-ups on aging balances — so overdue AR doesn't sit there month after month.",
      ctaTier: "analyzer",
    },
    benefits: [
      {
        title: "Automated follow-ups",
        description:
          "90+, 61–90, and 31–60 day buckets get systematic outreach — not when someone finds time.",
      },
      {
        title: "Nothing slips through",
        description:
          "Every aging account is tracked, sequenced, and worked — without a spreadsheet.",
      },
      {
        title: "Money back in the bank",
        description:
          "Balances move from overdue buckets to collected — visible week over week.",
      },
    ],
    deepDives: [
      {
        headline: "Patients pay when you make it easy.",
        body: "Payment links by text and email give patients a one-tap path to settle — alongside payer follow-ups.",
        reversed: false,
      },
      {
        headline: "Recovery you can measure.",
        body: "Watch aging buckets shrink and collected totals climb — all in one live dashboard.",
        reversed: true,
      },
    ],
    workflow: {
      headline: "How it fits your workflow",
      subhead:
        "Your AR report becomes an active recovery queue — not a problem you revisit quarterly.",
      steps: [
        {
          title: "Aging report synced",
          description:
            "Outstanding balances import from your PMS and sort into aging buckets automatically.",
        },
        {
          title: "Follow-ups fire on schedule",
          description:
            "Payer and patient outreach runs by bucket — calls, emails, and payment links as needed.",
        },
        {
          title: "Collected totals rise",
          description:
            "Recovered revenue posts back. Your team gets a clear picture of what's left.",
        },
      ],
    },
    closingCta: {
      headline: "Ready to stop leaving money on the table?",
      subhead:
        "Run the savings analyzer — then see AR recovery running in the background.",
      primaryTier: "analyzer",
      secondaryTier: "demo",
    },
    highlightStat: productHighlightStats.arRecovery,
  },

  reporting: {
    meta: {
      title: "Reporting & Analytics",
      description:
        "Total visibility into dental collections, claims performance, and practice revenue — updated daily.",
    },
    hero: {
      headline: "Your numbers. Always current.",
      subhead:
        "Collections, claims, and AR aging in one dashboard — so you always know where revenue stands.",
      ctaTier: "sandbox",
    },
    benefits: [
      {
        title: "Full visibility",
        description:
          "Net collections, denial rates, and outstanding AR — no exporting spreadsheets.",
      },
      {
        title: "Daily updates",
        description:
          "Metrics refresh as claims pay and balances move — not a month-end surprise.",
      },
      {
        title: "Trends that matter",
        description:
          "See collections trajectory, aging shifts, and performance over time at a glance.",
      },
    ],
    deepDives: [
      {
        headline: "AR aging, live.",
        body: "Watch balances move across buckets as follow-ups recover revenue — not a static snapshot from last month.",
        reversed: false,
      },
      {
        headline: "Claims performance, clear.",
        body: "Rejection rates, resubmissions, and clean-claim metrics — side by side, before and after Veridian.",
        reversed: true,
      },
    ],
    workflow: {
      headline: "How it fits your workflow",
      subhead:
        "Data flows from your PMS and payers. Reports build themselves — you just review.",
      steps: [
        {
          title: "Data syncs automatically",
          description:
            "Claims, payments, and AR import from your systems — no manual uploads.",
        },
        {
          title: "Dashboard updates daily",
          description:
            "Collections, aging, and claim status refresh as activity posts.",
        },
        {
          title: "Decisions get easier",
          description:
            "Spot trends early, share with partners, and know exactly where to focus.",
        },
      ],
    },
    closingCta: {
      headline: "Ready for numbers you can trust?",
      subhead:
        "Explore the live dashboards — then book a demo to see your own data in context.",
      primaryTier: "sandbox",
      secondaryTier: "demo",
    },
    highlightStat: productHighlightStats.reporting,
  },
};

/* -------------------------------------------------------------------------- */
/*  Solutions pages                                                           */
/* -------------------------------------------------------------------------- */

export type SolutionsContentKey = "solo" | "groups" | "specialty" | "newPractices";

type SolutionBlockCopy = {
  headline: string;
  body: string;
  reversed?: boolean;
};

type SolutionTestimonialCopy = {
  quote: string;
  name: string;
  role: string;
  /** // PLACEHOLDER — illustrative quote; replace with verified customer story */
  isPlaceholder: true;
};

type SolutionsClosingCtaCopy = {
  headline: string;
  subhead: string;
  primaryTier: keyof typeof conversionTiers;
  secondaryTier: keyof typeof conversionTiers;
};

export type SolutionsPageCopy = {
  meta: { title: string; description: string };
  hero: {
    audienceLabel: string;
    headline: string;
    subhead: string;
    ctaTier: keyof typeof conversionTiers;
  };
  highlightStat: { value: string; label: string };
  challenges: { headline: string; items: string[] };
  howWeSolve: {
    headline: string;
    subhead: string;
    sections: SolutionBlockCopy[];
  };
  testimonial: SolutionTestimonialCopy;
  closingCta: SolutionsClosingCtaCopy;
};

/** // PLACEHOLDER — replace with verified audience metrics */
export const solutionHighlightStats = {
  solo: { value: "12+ hrs", label: "saved per week on billing" },
  groups: { value: "12", label: "locations, one dashboard" },
  specialty: { value: "94%", label: "first-pass acceptance" },
  newPractices: { value: "Day 1", label: "billing ready to go" },
} as const;

export const solutionPages: Record<SolutionsContentKey, SolutionsPageCopy> = {
  solo: {
    meta: {
      title: "Solo & Private Practices",
      description:
        "Billing support built for solo dentists — reclaim your time, reduce denials, and get paid without hiring a billing team.",
    },
    hero: {
      audienceLabel: "Solo & private practices",
      headline: "You run the practice. We run the billing.",
      subhead:
        "One person wearing every hat shouldn't mean billing at 9 PM. Veridian handles claims, follow-ups, and collections — so you stay chairside.",
      ctaTier: "analyzer",
    },
    highlightStat: solutionHighlightStats.solo,
    challenges: {
      headline: "Challenges you face",
      items: [
        "You're the dentist, office manager, and billing department — all at once.",
        "Denials and resubmissions eat hours your front desk doesn't have.",
        "Hiring dedicated billing staff doesn't pencil out at your volume.",
        "Cash flow stays unpredictable when reimbursements lag behind production.",
      ],
    },
    howWeSolve: {
      headline: "How we solve it",
      subhead:
        "Full-cycle billing that works like an in-house team — without the overhead.",
      sections: [
        {
          headline: "Claims handled end to end.",
          body: "From scrubbing to submission to payment posting — every claim tracked until it's paid.",
          reversed: false,
        },
        {
          headline: "Eligibility without the phone calls.",
          body: "Benefits verified before the patient arrives — no more 20-minute holds with payers.",
          reversed: true,
        },
      ],
    },
    testimonial: {
      quote:
        "I was doing billing at 9 PM after seeing patients all day. Veridian took it off my plate — denials dropped and I actually leave on time now.",
      name: "Dr. Michael Torres",
      role: "Owner, Torres Family Dentistry · Solo practice, Austin TX",
      isPlaceholder: true,
    },
    closingCta: {
      headline: "Ready to get your evenings back?",
      subhead:
        "Run the savings analyzer — then book a demo to see solo-practice billing in action.",
      primaryTier: "analyzer",
      secondaryTier: "demo",
    },
  },

  groups: {
    meta: {
      title: "Group Practices & DSOs",
      description:
        "Centralized dental billing for multi-location groups and DSOs — consistent workflows, unified reporting, and scalable collections.",
    },
    hero: {
      audienceLabel: "Group practices & DSOs",
      headline: "One billing partner across every location.",
      subhead:
        "Standardize claims, eligibility, and collections across your network — with roll-up reporting that shows what's working at each site.",
      ctaTier: "sandbox",
    },
    highlightStat: solutionHighlightStats.groups,
    challenges: {
      headline: "Challenges you face",
      items: [
        "Each location runs billing differently — and performance varies wildly.",
        "Leadership lacks real-time visibility into collections and AR by site.",
        "Scaling billing staff with every new acquisition is slow and expensive.",
        "Inconsistent claim quality creates denial spikes at specific locations.",
      ],
    },
    howWeSolve: {
      headline: "How we solve it",
      subhead:
        "One workflow, every location — with the reporting your leadership team needs.",
      sections: [
        {
          headline: "Network-wide visibility.",
          body: "Collections, AR aging, and denial rates by location — in one dashboard your leadership can actually use.",
          reversed: false,
        },
        {
          headline: "Standardized claims across sites.",
          body: "The same scrubbing, submission, and follow-up process everywhere — so quality doesn't depend on who's at the front desk.",
          reversed: true,
        },
      ],
    },
    testimonial: {
      quote:
        "We went from five different billing processes to one. Leadership finally has a single view across all twelve locations — and our denial rate is down network-wide.",
      name: "Rachel Whitmore",
      role: "VP of Revenue Cycle, Summit Dental Group · 12 locations",
      isPlaceholder: true,
    },
    closingCta: {
      headline: "Ready to unify billing across your network?",
      subhead:
        "Explore the multi-location dashboards — then talk to us about rolling out across your group.",
      primaryTier: "sandbox",
      secondaryTier: "demo",
    },
  },

  specialty: {
    meta: {
      title: "Specialty Practices",
      description:
        "Billing expertise for ortho, oral surgery, and perio — complex claims, attachments, and specialty coding handled correctly.",
    },
    hero: {
      audienceLabel: "Specialty practices",
      headline: "Complex claims. Clean submissions.",
      subhead:
        "Ortho, oral surgery, and perio claims need more than generic billing. Veridian knows specialty coding, attachments, and payer quirks.",
      ctaTier: "demo",
    },
    highlightStat: solutionHighlightStats.specialty,
    challenges: {
      headline: "Challenges you face",
      items: [
        "Specialty claims require attachments, narratives, and codes general billers miss.",
        "One missing X-ray or wrong modifier triggers denials on large reimbursements.",
        "Payer rules differ by specialty — and change without warning.",
        "Your team spends more time on documentation than on patient care.",
      ],
    },
    howWeSolve: {
      headline: "How we solve it",
      subhead:
        "Specialty-trained billing that catches errors before they become denials.",
      sections: [
        {
          headline: "Tracked through to payment.",
          body: "Multi-stage specialty claims with attachments and narratives — followed until every dollar is collected.",
          reversed: false,
        },
        {
          headline: "Benefits verified for specialty procedures.",
          body: "Coverage limits, prior auth requirements, and frequency rules — confirmed before treatment, not after a denial.",
          reversed: true,
        },
      ],
    },
    testimonial: {
      quote:
        "Ortho claims with attachments used to come back denied half the time. Veridian knows our codes and payer requirements — first-pass acceptance is the best it's ever been.",
      name: "Dr. Amanda Kessler",
      role: "Clinical Director, Northside Orthodontics · 3 providers",
      isPlaceholder: true,
    },
    closingCta: {
      headline: "Ready to stop fighting specialty denials?",
      subhead:
        "Book a demo — or try the claim scrubber live to see how we catch errors early.",
      primaryTier: "demo",
      secondaryTier: "sandbox",
    },
  },

  newPractices: {
    meta: {
      title: "New & Growing Practices",
      description:
        "Get billing right from day one — PMS integration, clean claims, and scalable workflows for practices that are just getting started.",
    },
    hero: {
      audienceLabel: "New & growing practices",
      headline: "Start with billing done right.",
      subhead:
        "Opening or scaling a practice is hard enough. Veridian sets up your revenue cycle from scratch — integrated, compliant, and ready to grow.",
      ctaTier: "demo",
    },
    highlightStat: solutionHighlightStats.newPractices,
    challenges: {
      headline: "Challenges you face",
      items: [
        "You're building everything at once — and billing often gets pushed to later.",
        "Payer enrollment, credentialing, and fee schedules take months you don't have.",
        "Bad habits early on mean denials and AR problems that compound over time.",
        "You need billing that scales when you add providers or open a second location.",
      ],
    },
    howWeSolve: {
      headline: "How we solve it",
      subhead:
        "A billing foundation built for growth — not a patch you'll outgrow in a year.",
      sections: [
        {
          headline: "Connected from day one.",
          body: "We integrate with your PMS, enroll your payers, and stand up clean workflows before your first claim goes out.",
          reversed: false,
        },
        {
          headline: "Clean claims from the start.",
          body: "Our scrubber catches coding errors and missing fields early — so your denial rate stays low as you grow.",
          reversed: true,
        },
      ],
    },
    testimonial: {
      quote:
        "We opened with Veridian handling billing from week one. No learning curve, no denial backlog — just clean claims while we focused on filling the schedule.",
      name: "Dr. Priya Sharma",
      role: "Founder, Harbor View Dentistry · Opened 2024",
      isPlaceholder: true,
    },
    closingCta: {
      headline: "Ready to launch with billing handled?",
      subhead:
        "Book a setup walkthrough — or explore the integration flow to see how day-one onboarding works.",
      primaryTier: "demo",
      secondaryTier: "sandbox",
    },
  },
};

/* -------------------------------------------------------------------------- */
/*  Playground hub                                                            */
/* -------------------------------------------------------------------------- */

export const playgroundContent = {
  meta: {
    title: "Playground",
    description:
      "Try Veridian's interactive demos — claims, eligibility, payments, and more. No signup required.",
  },
  hero: {
    headline: "See it work. No signup, no sales call.",
    subhead:
      "Every tool below runs live in your browser — scrub claims, verify benefits, and estimate your savings.",
    sandboxCta: "Launch the sandbox",
    analyzerCta: "Get my revenue analysis",
  },
  explore: {
    headline: "Pick what to explore",
    openFullLabel: "Open full demo",
  },
  analyzer: {
    headline: "What could you recover?",
    subhead: "Adjust your numbers — see estimated revenue and hours saved in real time.",
  },
  sandboxBand: {
    headline: "Want the full experience?",
    subhead: "Open the sandbox for every demo in one immersive workspace.",
    cta: "Launch full sandbox",
  },
  closingCta: {
    headline: "Like what you see?",
    subhead: "Book a walkthrough with our team — we'll map Veridian to your practice.",
    primaryTier: "demo" as const,
    secondaryTier: "sandbox" as const,
  },
};
