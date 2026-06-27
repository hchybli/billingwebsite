import type { ReactNode } from "react";

type MockupFrameProps = {
  children: ReactNode;
  label?: string;
};

export function MockupFrame({ children, label }: MockupFrameProps) {
  return (
    <div aria-hidden className="mockup-shell relative w-full select-none">
      <div className="pointer-events-none absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-primary/[0.07] via-transparent to-transparent blur-xl sm:-inset-4" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_48px_-24px_rgba(26,26,26,0.12),0_0_0_1px_rgba(26,26,26,0.03)]">
        {label && (
          <div className="border-b border-border bg-background/60 px-4 py-2.5">
            <span className="text-caption text-foreground-subtle">{label}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
