import type { ComponentType } from "react";
import Link from "next/link";

import {
  ARRecoveryDemo,
  ClaimLifecycleDemo,
  ClaimScrubberDemo,
  EligibilityCheckDemo,
  IntegrationFlowDemo,
  PaymentRequestDemo,
  RevenueDashboardDemo,
  SavingsCalculator,
} from "@/components/demos";

export const metadata = {
  title: "Demo playground",
  robots: {
    index: false,
    follow: false,
  },
};

const flagshipDemos = [
  {
    title: "Claim lifecycle",
    description: "Draft → scrubbed → submitted → paid with live pipeline progress.",
    component: ClaimLifecycleDemo,
  },
  {
    title: "Eligibility check",
    description: "Cursor-driven verification with loading shimmer and benefit reveal.",
    component: EligibilityCheckDemo,
  },
  {
    title: "Revenue dashboard",
    description: "Collected totals, trending chart, and AR aging that animate on step.",
    component: RevenueDashboardDemo,
  },
  {
    title: "Payment request",
    description: "Outbound patient message, payment confirmation, and ledger update.",
    component: PaymentRequestDemo,
  },
] as const;

const lighterDemos = [
  {
    title: "AR recovery",
    description:
      "Aging buckets shift as automated follow-ups recover overdue balances.",
    component: ARRecoveryDemo,
  },
  {
    title: "Claim scrubber",
    description:
      "Inline error flag on a bad procedure code, with red→green fix (autoplay or manual).",
    component: ClaimScrubberDemo,
  },
  {
    title: "Savings calculator",
    description:
      "Real interactive inputs — estimate recovered revenue and hours saved per year.",
    component: SavingsCalculator,
    bare: true,
  },
  {
    title: "Integration flow",
    description:
      "PMS systems connect into Veridian with animated data lines and payment output.",
    component: IntegrationFlowDemo,
  },
] as const;

function DemoSection({
  title,
  description,
  component: Demo,
  bare = false,
}: {
  title: string;
  description: string;
  component: ComponentType;
  bare?: boolean;
}) {
  return (
    <div>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="mt-2 text-body-sm text-foreground-muted">{description}</p>
      <div className={bare ? "mt-6" : "mt-6"}>
        <Demo />
      </div>
    </div>
  );
}

export default function DemosPage() {
  return (
    <section className="section-padding">
      <div className="container-content max-w-4xl">
        <p className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
          Internal
        </p>
        <h1 className="mt-3 text-heading-sm sm:text-heading tracking-[-0.02em]">
          Interactive demos
        </h1>
        <p className="mt-4 max-w-2xl text-body text-foreground-muted">
          Flagship simulations and lighter embeddable elements — auto-play where noted,
          pause on hover. Placeholder data unless marked interactive.
        </p>

        <div className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-foreground-subtle">
            Flagship demos
          </h2>
          <div className="mt-8 flex flex-col gap-16 lg:gap-20">
            {flagshipDemos.map((demo) => (
              <DemoSection key={demo.title} {...demo} />
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-foreground-subtle">
            Lighter elements
          </h2>
          <div className="mt-8 flex flex-col gap-16 lg:gap-20">
            {lighterDemos.map((demo) => (
              <DemoSection key={demo.title} {...demo} />
            ))}
          </div>
        </div>

        <p className="mt-12">
          <Link href="/" className="link-ghost">
            ← Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
