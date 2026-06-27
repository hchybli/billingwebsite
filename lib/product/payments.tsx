import { CreditCard, MessageSquare, TrendingUp } from "lucide-react";

import {
  ARRecoveryDemo,
  PaymentRequestDemo,
  RevenueDashboardDemo,
} from "@/components/demos";
import { assembleProductContent } from "@/lib/product/assemble";

export const paymentsProductContent = assembleProductContent({
  key: "payments",
  icons: [MessageSquare, CreditCard, TrendingUp],
  heroDemo: <PaymentRequestDemo />,
  deepDiveVisuals: [
    <ARRecoveryDemo key="ar" />,
    <RevenueDashboardDemo key="dashboard" />,
  ],
  sandboxHash: "payment-request",
});
