import { ClaimLifecycleDemo } from "@/components/demos";
import { MultiLocationRevenueDemo } from "@/components/solutions";
import { assembleSolutionsContent } from "@/lib/solutions/assemble";

export const groupsSolutionsContent = assembleSolutionsContent({
  key: "groups",
  heroDemo: <MultiLocationRevenueDemo />,
  howWeSolveVisuals: [
    <MultiLocationRevenueDemo key="rollup" />,
    <ClaimLifecycleDemo key="claims" />,
  ],
  analyzerBand: { demo: <MultiLocationRevenueDemo /> },
});
