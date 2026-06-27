import { dashboardMock } from "@/lib/hero";

const statusStyles = {
  Paid: "bg-primary-muted text-primary",
  Pending: "bg-[#F5F0E8] text-[#8A6D3B]",
  Submitted: "bg-[#EEF2FF] text-[#3D5A80]",
} as const;

export function HeroDashboard() {
  return (
    <div
      aria-hidden
      className="relative w-full select-none"
    >
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-transparent blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_32px_64px_-28px_rgba(26,26,26,0.14),0_0_0_1px_rgba(26,26,26,0.03)]">
        <div className="flex items-center gap-2 border-b border-border bg-background/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8E8E4]" />
          <span className="ml-3 text-caption text-foreground-subtle">
            Veridian · Claims
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
                Overview
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                June 2026
              </p>
            </div>
            <span className="rounded-full border border-border bg-background px-3 py-1 text-caption text-foreground-muted">
              Last 30 days
            </span>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-background p-4 sm:p-5">
            <p className="text-body-sm text-foreground-muted">
              {dashboardMock.collectedLabel}
            </p>
            <div className="mt-2 flex items-end gap-3">
              <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {dashboardMock.collectedAmount}
              </p>
              <span className="mb-1 rounded-full bg-primary-muted px-2 py-0.5 text-caption font-medium text-primary">
                {dashboardMock.collectedChange}
              </span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full w-[72%] rounded-full bg-primary" />
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Recent claims</p>
              <span className="text-caption text-foreground-subtle">
                {dashboardMock.claims.length} active
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
              <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-border bg-background/80 px-4 py-2.5 text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
                <span>Patient</span>
                <span className="hidden sm:block">Amount</span>
                <span className="text-right">Status</span>
              </div>

              <ul>
                {dashboardMock.claims.map((claim, index) => (
                  <li
                    key={claim.patient}
                    className={`grid grid-cols-[1fr_auto_auto] items-center gap-3 px-4 py-3.5 ${
                      index !== dashboardMock.claims.length - 1
                        ? "border-b border-border"
                        : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {claim.patient}
                      </p>
                      <p className="truncate text-caption text-foreground-subtle">
                        {claim.procedure}
                      </p>
                    </div>
                    <span className="hidden text-sm tabular-nums text-foreground-muted sm:block">
                      {claim.amount}
                    </span>
                    <span
                      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-caption font-medium ${statusStyles[claim.status]}`}
                    >
                      {claim.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
