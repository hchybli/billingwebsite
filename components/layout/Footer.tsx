import Link from "next/link";

import {
  footerDisclaimer,
  footerNavigation,
  siteConfig,
  socialLinks,
} from "@/lib/site";

function SocialIcon({
  icon,
  className,
}: {
  icon: (typeof socialLinks)[number]["icon"];
  className?: string;
}) {
  if (icon === "linkedin") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (icon === "x") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const footerColumns = [
  { title: "Product", links: footerNavigation.product },
  { title: "Solutions", links: footerNavigation.solutions },
  { title: "Platform", links: footerNavigation.platform },
  { title: "Company", links: footerNavigation.company },
  { title: "Resources", links: footerNavigation.resources },
  { title: "Legal", links: footerNavigation.legal },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-shell bg-background">
      <div className="container-content section-padding !pb-10 lg:!pb-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-[minmax(0,1.4fr)_repeat(6,minmax(0,1fr))] lg:gap-8 xl:gap-10">
          <div className="max-w-sm sm:col-span-2 md:col-span-3 lg:col-span-4 xl:col-span-1 xl:max-w-xs">
            <Link href="/" className="wordmark">
              {siteConfig.name}
            </Link>
            <p className="mt-4 text-body-sm leading-relaxed text-foreground-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 text-body-sm leading-relaxed text-foreground-subtle">
              {siteConfig.description}
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-medium text-foreground">{column.title}</p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-border py-8 lg:mt-16 lg:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-caption text-foreground-subtle">
              &copy; {year} {siteConfig.name}. All rights reserved.
            </p>

            <ul className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <Link
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-button text-foreground-subtle transition-colors hover:bg-surface hover:text-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SocialIcon icon={social.icon} className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-3xl text-caption leading-relaxed text-foreground-subtle">
            {footerDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
