import { HeartHandshake, ShieldCheck, Sparkles, Target } from "lucide-react";

import type { CompanyStat, CompanyValue, TeamMember } from "@/lib/company/types";
import { bookDemo } from "@/lib/product/shared";

export const aboutPageContent = {
  meta: {
    title: "About",
    description:
      "Veridian is on a mission to fix dental billing — with a team that treats your revenue cycle like their own.",
  },
  mission: {
    headline: "Dental billing is broken. We're fixing it.",
    narrative: [
      "For too long, dental practices have been stuck between outdated processes and overwhelmed staff. Denials pile up. Payer hold times eat the day. And the people who should be caring for patients end up chasing reimbursements instead.",
      "Veridian exists to change that. We built a billing operation that combines experienced dental billers with modern tools — so practices get clean claims, faster collections, and clear reporting without adding headcount.",
      "We're not a software company that dabbles in billing. We're a billing partner that uses software to do the job better. Every claim, every follow-up, every dollar — owned end to end.",
    ],
  },
  values: [
    {
      icon: Target,
      title: "Own the outcome",
      description:
        "We don't hand off problems. Every claim, denial, and balance is our responsibility until it's resolved.",
    },
    {
      icon: ShieldCheck,
      title: "Protect the practice",
      description:
        "Patient data and practice revenue deserve the highest standard of care — in process and in practice.",
    },
    {
      icon: HeartHandshake,
      title: "Partner, not vendor",
      description:
        "We embed with your team, learn your workflows, and adapt as your practice grows.",
    },
    {
      icon: Sparkles,
      title: "Clarity over complexity",
      description:
        "Billing shouldn't require a decoder ring. We report in plain language and keep you informed.",
    },
  ] satisfies CompanyValue[],
  stats: [
    { value: "500+", label: "practices supported" },
    { value: "98%", label: "clean claim rate" },
    { value: "21-day", label: "faster collections" },
    { value: "2019", label: "founded" },
  ] satisfies CompanyStat[],
  team: {
    headline: "The people behind your billing",
    subhead:
      "A team of dental billing specialists, client success managers, and engineers — united by one goal: get practices paid.",
    members: [
      { id: "1", name: "Alex Rivera", role: "Co-founder & CEO", initials: "AR" },
      { id: "2", name: "Jordan Lee", role: "Co-founder & COO", initials: "JL" },
      { id: "3", name: "Morgan Patel", role: "Head of Client Success", initials: "MP" },
      { id: "4", name: "Casey Nguyen", role: "Head of Billing Operations", initials: "CN" },
      { id: "5", name: "Taylor Brooks", role: "Head of Engineering", initials: "TB" },
      { id: "6", name: "Riley Chen", role: "Head of Revenue Cycle", initials: "RC" },
    ] satisfies TeamMember[],
    placeholderNote: "Team photos are placeholders for design purposes.",
  },
  closingCta: {
    headline: "Want to work with us?",
    subhead: "See how Veridian handles billing for practices like yours.",
    primary: bookDemo,
    secondary: { label: "View careers", href: "/careers" },
  },
} as const;
