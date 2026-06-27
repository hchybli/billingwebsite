"use client";

import dynamic from "next/dynamic";

import { DemoSkeleton } from "@/components/demos/DemoSkeleton";

const skeleton = () => <DemoSkeleton />;

export const LazyClaimLifecycleDemo = dynamic(
  () =>
    import("@/components/demos/ClaimLifecycleDemo").then((m) => ({
      default: m.ClaimLifecycleDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyEligibilityCheckDemo = dynamic(
  () =>
    import("@/components/demos/EligibilityCheckDemo").then((m) => ({
      default: m.EligibilityCheckDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyPaymentRequestDemo = dynamic(
  () =>
    import("@/components/demos/PaymentRequestDemo").then((m) => ({
      default: m.PaymentRequestDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyRevenueDashboardDemo = dynamic(
  () =>
    import("@/components/demos/RevenueDashboardDemo").then((m) => ({
      default: m.RevenueDashboardDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyARRecoveryDemo = dynamic(
  () =>
    import("@/components/demos/ARRecoveryDemo").then((m) => ({
      default: m.ARRecoveryDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyClaimScrubberDemo = dynamic(
  () =>
    import("@/components/demos/ClaimScrubberDemo").then((m) => ({
      default: m.ClaimScrubberDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazyIntegrationFlowDemo = dynamic(
  () =>
    import("@/components/demos/IntegrationFlowDemo").then((m) => ({
      default: m.IntegrationFlowDemo,
    })),
  { loading: skeleton, ssr: false }
);

export const LazySavingsCalculator = dynamic(
  () =>
    import("@/components/demos/SavingsCalculator").then((m) => ({
      default: m.SavingsCalculator,
    })),
  { loading: skeleton, ssr: false }
);
