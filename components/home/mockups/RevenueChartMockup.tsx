import { MockupFrame } from "@/components/home/mockups/MockupFrame";

const bars = [
  { label: "Jan", height: 42 },
  { label: "Feb", height: 55 },
  { label: "Mar", height: 48 },
  { label: "Apr", height: 62 },
  { label: "May", height: 58 },
  { label: "Jun", height: 78 },
] as const;

export function RevenueChartMockup() {
  return (
    <MockupFrame label="Veridian · Revenue">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-body-sm text-foreground-muted">Revenue collected</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              $847k
            </p>
          </div>
          <span className="rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary">
            +18 days faster
          </span>
        </div>

        <div className="mt-6 flex h-36 items-end justify-between gap-2 border-b border-border pb-2">
          {bars.map((bar) => (
            <div key={bar.label} className="flex h-full flex-1 flex-col items-center">
              <div className="flex w-full max-w-[2.25rem] flex-1 items-end">
                <div
                  className="w-full rounded-md bg-primary"
                  style={{ height: `${bar.height}%` }}
                />
              </div>
              <span className="mt-2 text-[10px] text-foreground-subtle">{bar.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-background p-3.5">
            <p className="text-caption text-foreground-subtle">Avg. reimbursement</p>
            <p className="mt-1 text-lg font-semibold text-foreground">12.4 days</p>
          </div>
          <div className="rounded-xl border border-border bg-background p-3.5">
            <p className="text-caption text-foreground-subtle">Collection rate</p>
            <p className="mt-1 text-lg font-semibold text-primary">96.8%</p>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}
