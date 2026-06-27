"use client";

import type { ReactNode } from "react";

import {
  ClaimLifecycleDemo,
  EligibilityCheckDemo,
  PaymentRequestDemo,
} from "@/components/demos";
import {
  LazyARRecoveryDemo,
  LazyClaimScrubberDemo,
  LazyIntegrationFlowDemo,
  LazyRevenueDashboardDemo,
} from "@/lib/lazy-demos";

export type PlaygroundDemoCard = {
  id: string;
  title: string;
  demo: ReactNode;
};

const eagerDemos: PlaygroundDemoCard[] = [
  {
    id: "claim-lifecycle",
    title: "Claim lifecycle",
    demo: <ClaimLifecycleDemo />,
  },
  {
    id: "eligibility-check",
    title: "Eligibility check",
    demo: <EligibilityCheckDemo />,
  },
  {
    id: "payment-request",
    title: "Payment request",
    demo: <PaymentRequestDemo />,
  },
];

const lazyDemos: PlaygroundDemoCard[] = [
  {
    id: "revenue-dashboard",
    title: "Revenue dashboard",
    demo: <LazyRevenueDashboardDemo />,
  },
  {
    id: "ar-recovery",
    title: "AR recovery",
    demo: <LazyARRecoveryDemo />,
  },
  {
    id: "claim-scrubber",
    title: "Claim scrubber",
    demo: <LazyClaimScrubberDemo />,
  },
  {
    id: "integration-flow",
    title: "Integration flow",
    demo: <LazyIntegrationFlowDemo />,
  },
];

export const playgroundDemoCards: PlaygroundDemoCard[] = [
  ...eagerDemos,
  ...lazyDemos,
];
