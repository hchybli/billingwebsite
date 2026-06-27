import { MockupFrame } from "@/components/home/mockups/MockupFrame";

const claims = [
  { id: "CLM-4821", patient: "M. Chen", status: "Accepted", tone: "success" },
  { id: "CLM-4819", patient: "A. Brooks", status: "Accepted", tone: "success" },
  { id: "CLM-4816", patient: "T. Walsh", status: "In review", tone: "neutral" },
] as const;

const toneStyles = {
  success: "bg-primary-muted text-primary",
  neutral: "bg-background text-foreground-muted border border-border",
} as const;

export function ClaimsStatusMockup() {
  return (
    <MockupFrame label="Veridian · Claim submission">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">Submission queue</p>
            <p className="mt-1 text-caption text-foreground-subtle">Today · 14 claims</p>
          </div>
          <span className="rounded-full bg-primary-muted px-2.5 py-1 text-caption font-medium text-primary">
            98.2% clean
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-background p-3.5">
            <p className="text-caption text-foreground-subtle">Rejections</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">0.8%</p>
          </div>
          <div className="rounded-xl border border-border bg-background p-3.5">
            <p className="text-caption text-foreground-subtle">Resubmissions</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-primary">↓ 41%</p>
          </div>
        </div>

        <ul className="mt-5 overflow-hidden rounded-xl border border-border">
          {claims.map((claim, index) => (
            <li
              key={claim.id}
              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                index !== claims.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{claim.patient}</p>
                <p className="text-caption text-foreground-subtle">{claim.id}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-caption font-medium ${toneStyles[claim.tone]}`}
              >
                {claim.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MockupFrame>
  );
}
