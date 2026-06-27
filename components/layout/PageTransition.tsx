"use client";

type PageTransitionProps = {
  children: React.ReactNode;
};

/** Stable wrapper — route exit animations live in app/template.tsx when enabled. */
export function PageTransition({ children }: PageTransitionProps) {
  return <div className="min-h-0">{children}</div>;
}
