import type { Metadata } from "next";

import { Features } from "@/components/home/Features";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { HomeSavingsSection } from "@/components/home/HomeSavingsSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StatsBand } from "@/components/home/StatsBand";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustBar } from "@/components/home/TrustBar";
import { ValueProp } from "@/components/home/ValueProp";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ValueProp />
      <Features />
      <HomeSavingsSection />
      <StatsBand />
      <Testimonials />
      <HowItWorks />
      <FinalCTA />
    </>
  );
}
