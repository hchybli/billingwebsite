import { MockupFrame } from "@/components/home/mockups/MockupFrame";

const coverage = [
  { label: "Preventive", value: "100%" },
  { label: "Basic", value: "80%" },
  { label: "Major", value: "50%" },
] as const;

export function EligibilityMockup() {
  return (
    <MockupFrame label="Veridian · Eligibility">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-foreground">R. Martinez</p>
            <p className="mt-0.5 text-caption text-foreground-subtle">
              Delta Dental · PPO
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Verified
          </span>
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background p-4">
          <div className="flex items-center justify-between text-caption text-foreground-subtle">
            <span>Member ID</span>
            <span className="font-medium text-foreground">DDX-9284710</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-caption text-foreground-subtle">
            <span>Effective date</span>
            <span className="font-medium text-foreground">Jan 1, 2026</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-caption text-foreground-subtle">
            <span>Remaining annual max</span>
            <span className="font-medium text-foreground">$1,840</span>
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-caption font-medium uppercase tracking-[0.06em] text-foreground-subtle">
            Coverage breakdown
          </p>
          <ul className="space-y-2">
            {coverage.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5"
              >
                <span className="text-sm text-foreground-muted">{item.label}</span>
                <span className="text-sm font-medium text-foreground">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MockupFrame>
  );
}
