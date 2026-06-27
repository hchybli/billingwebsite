import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const helpfulLinks = [
  { label: "Product overview", href: "/product/claims" },
  { label: "Pricing", href: "/pricing" },
  { label: "Help center", href: "/help" },
  { label: "Contact", href: "/contact" },
] as const;

export default function NotFound() {
  return (
    <section className="section-padding flex flex-1 items-center">
      <div className="container-content w-full">
        <div className="mx-auto max-w-lg text-center">
          <div
            aria-hidden
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface text-2xl font-semibold tracking-tight text-primary"
          >
            404
          </div>
          <h1 className="mt-8 text-balance text-heading sm:text-heading-lg tracking-[-0.02em]">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-5 text-body-lg text-foreground-muted">
            The page you&apos;re looking for may have moved, or the link might be
            incorrect. Head back to {siteConfig.name} to keep exploring.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" href="/">
              Back to home
            </Button>
            <Link href="/contact" className="link-ghost">
              Book a demo
            </Link>
          </div>

          <nav aria-label="Helpful links" className="mt-12 border-t border-border pt-8">
            <p className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
              Popular pages
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {helpfulLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
