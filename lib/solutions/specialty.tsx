import {
  ClaimScrubberDemo,
  ClaimLifecycleDemo,
  EligibilityCheckDemo,
} from "@/components/demos";
import { assembleSolutionsContent } from "@/lib/solutions/assemble";

export const specialtySolutionsContent = assembleSolutionsContent({
  key: "specialty",
  heroDemo: <ClaimScrubberDemo />,
  howWeSolveVisuals: [
    <ClaimLifecycleDemo key="lifecycle" />,
    <EligibilityCheckDemo key="eligibility" />,
  ],
  analyzerBand: { demo: <ClaimScrubberDemo /> },
});
