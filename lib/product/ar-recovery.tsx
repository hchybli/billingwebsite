import { Bell, DollarSign, RefreshCw } from "lucide-react";

import {
  ARRecoveryDemo,
  PaymentRequestDemo,
  RevenueDashboardDemo,
} from "@/components/demos";
import { assembleProductContent } from "@/lib/product/assemble";

export const arRecoveryProductContent = assembleProductContent({
  key: "arRecovery",
  icons: [RefreshCw, Bell, DollarSign],
  heroDemo: <ARRecoveryDemo />,
  deepDiveVisuals: [
    <PaymentRequestDemo key="payments" />,
    <RevenueDashboardDemo key="dashboard" />,
  ],
  sandboxHash: "ar-recovery",
});
