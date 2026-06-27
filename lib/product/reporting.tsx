import { BarChart3, Eye, LineChart } from "lucide-react";

import { ARRecoveryDemo, RevenueDashboardDemo } from "@/components/demos";
import { RejectionsComparison } from "@/components/product/RejectionsComparison";
import { assembleProductContent } from "@/lib/product/assemble";

export const reportingProductContent = assembleProductContent({
  key: "reporting",
  icons: [Eye, BarChart3, LineChart],
  heroDemo: <RevenueDashboardDemo />,
  deepDiveVisuals: [
    <ARRecoveryDemo key="ar" />,
    <RejectionsComparison key="rejections" />,
  ],
  sandboxHash: "revenue-dashboard",
});
