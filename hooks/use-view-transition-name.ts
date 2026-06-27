"use client";

import { usePathname } from "next/navigation";

/** Route-scoped view-transition names to avoid cross-page duplicate conflicts */
export function useViewTransitionNames() {
  const pathname = usePathname();
  const slug = pathname.replace(/\//g, "-").replace(/^-|-$/g, "") || "home";

  return {
    heroHeading: `vt-hero-heading-${slug}`,
    heroMedia: `vt-hero-media-${slug}`,
    logo: "site-logo",
  } as const;
}
