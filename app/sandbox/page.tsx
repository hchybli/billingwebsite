import type { Metadata } from "next";

import SandboxView from "@/app/sandbox/sandbox-view";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sandbox",
  description:
    "Full interactive sandbox for Veridian demos — claims, eligibility, payments, and more.",
  openGraph: {
    title: `Sandbox | ${siteConfig.name}`,
    description:
      "Full interactive sandbox for Veridian demos — claims, eligibility, payments, and more.",
  },
};

export default function SandboxPage() {
  return <SandboxView />;
}
