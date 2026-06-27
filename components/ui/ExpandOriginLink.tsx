"use client";

import Link from "next/link";
import { useHydratedReducedMotion } from "@/hooks/use-hydrated-reduced-motion";
import { useRouter } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";

type ExpandOriginLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

const EXPAND_MS = 420;

export function ExpandOriginLink({ href, className, children }: ExpandOriginLinkProps) {
  const router = useRouter();
  const reduced = useHydratedReducedMotion();
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();

      if (reduced) {
        router.push(href);
        return;
      }

      setOrigin({ x: event.clientX, y: event.clientY });
      window.setTimeout(() => {
        router.push(href);
        setOrigin(null);
      }, EXPAND_MS);
    },
    [href, reduced, router]
  );

  return (
    <>
      <Link href={href} onClick={handleClick} className={className}>
        {children}
      </Link>
      {origin ? (
        <span
          aria-hidden
          className="expand-origin-overlay pointer-events-none fixed z-[200] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
          style={{ left: origin.x, top: origin.y }}
        />
      ) : null}
    </>
  );
}
