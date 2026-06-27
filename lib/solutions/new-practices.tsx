import { ClaimScrubberDemo, IntegrationFlowDemo } from "@/components/demos";
import { assembleSolutionsContent } from "@/lib/solutions/assemble";

export const newPracticesSolutionsContent = assembleSolutionsContent({
  key: "newPractices",
  heroDemo: <IntegrationFlowDemo />,
  howWeSolveVisuals: [
    <IntegrationFlowDemo key="integration" />,
    <ClaimScrubberDemo key="scrubber" />,
  ],
  analyzerBand: { demo: <IntegrationFlowDemo /> },
});
