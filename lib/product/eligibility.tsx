import { ClipboardCheck, PhoneOff, Zap } from "lucide-react";

import {
  ClaimLifecycleDemo,
  EligibilityCheckDemo,
  IntegrationFlowDemo,
} from "@/components/demos";
import { assembleProductContent } from "@/lib/product/assemble";

export const eligibilityProductContent = assembleProductContent({
  key: "eligibility",
  icons: [PhoneOff, Zap, ClipboardCheck],
  heroDemo: <EligibilityCheckDemo />,
  deepDiveVisuals: [
    <IntegrationFlowDemo key="integration" />,
    <ClaimLifecycleDemo key="claims" />,
  ],
  sandboxHash: "eligibility-check",
});
