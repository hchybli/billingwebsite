"use client";

import { Clock, Send, ShieldCheck } from "lucide-react";

import { ClaimLifecycleDemo, ClaimScrubberDemo } from "@/components/demos";
import { RejectionsComparison } from "@/components/product/RejectionsComparison";
import { assembleProductContent } from "@/lib/product/assemble";

export const claimsProductContent = assembleProductContent({
  key: "claims",
  icons: [ShieldCheck, Send, Clock],
  heroDemo: <ClaimLifecycleDemo />,
  deepDiveVisuals: [<ClaimScrubberDemo key="scrubber" />, <RejectionsComparison key="rejections" />],
  sandboxHash: "claim-lifecycle",
});
