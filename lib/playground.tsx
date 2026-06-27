"use client";

import type { ComponentType, ReactElement } from "react";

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

export type PlaygroundDemoDefinition = {
  id: string;
  title: string;
  Component: ComponentType;
};

export const playgroundDemoDefinitions: PlaygroundDemoDefinition[] = [
  { id: "claim-lifecycle", title: "Claim lifecycle", Component: ClaimLifecycleDemo },
  {
    id: "eligibility-check",
    title: "Eligibility check",
    Component: EligibilityCheckDemo,
  },
  { id: "payment-request", title: "Payment request", Component: PaymentRequestDemo },
  {
    id: "revenue-dashboard",
    title: "Revenue dashboard",
    Component: LazyRevenueDashboardDemo,
  },
  { id: "ar-recovery", title: "AR recovery", Component: LazyARRecoveryDemo },
  { id: "claim-scrubber", title: "Claim scrubber", Component: LazyClaimScrubberDemo },
  {
    id: "integration-flow",
    title: "Integration flow",
    Component: LazyIntegrationFlowDemo,
  },
];

/** @deprecated Prefer playgroundDemoDefinitions + fresh `<Component />` mounts in sandbox */
export type PlaygroundDemoCard = PlaygroundDemoDefinition & {
  demo: ReactElement;
};

export const playgroundDemoCards: PlaygroundDemoCard[] = playgroundDemoDefinitions.map(
  (definition) => ({
    ...definition,
    demo: <definition.Component />,
  })
);
