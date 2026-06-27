"use client";

import {
  ClaimLifecycleDemo,
  EligibilityCheckDemo,
  SavingsCalculator,
} from "@/components/demos";
import { assembleSolutionsContent } from "@/lib/solutions/assemble";

export const soloSolutionsContent = assembleSolutionsContent({
  key: "solo",
  heroDemo: <SavingsCalculator />,
  howWeSolveVisuals: [
    <ClaimLifecycleDemo key="claims" />,
    <EligibilityCheckDemo key="eligibility" />,
  ],
  analyzerBand: { useCalculator: true },
});
