import { MockupFrame } from "@/components/home/mockups/MockupFrame";

const metrics = [
  { label: "Net collections", value: "$124,580", change: "+8.2%" },
  { label: "Outstanding AR", value: "$18,240", change: "↓ 12%" },
  { label: "Denial rate", value: "2.1%", change: "↓ 0.6%" },
  { label: "Clean claim rate", value: "98.2%", change: "+1.4%" },
] as const;

export function ReportingMockup() {
  return (
    <MockupFrame label="Veridian · Reports">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">Practice overview</p>
            <p className="mt-1 text-caption text-foreground-subtle">
              Updated daily · June 2026
            </p>
          </div>
          <span className="rounded-full border border-border bg-background px-3 py-1 text-caption text-foreground-muted">
            Export
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-background p-3.5"
            >
              <p className="text-caption text-foreground-subtle">{metric.label}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                {metric.value}
              </p>
              <p className="mt-1 text-caption font-medium text-primary">{metric.change}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">AR aging</p>
            <p className="text-caption text-foreground-subtle">By bucket</p>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              { label: "0–30 days", width: "68%" },
              { label: "31–60 days", width: "22%" },
              { label: "61–90 days", width: "10%" },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1 flex justify-between text-caption text-foreground-subtle">
                  <span>{row.label}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary/70"
                    style={{ width: row.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}
