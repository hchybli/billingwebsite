"use client";

import { useMemo, useState } from "react";

import { AnimatedNumber } from "@/components/demos/AnimatedNumber";
import { computeSavings } from "@/lib/demos/data";

type SliderFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  format,
  onChange,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm text-foreground-muted">{label}</label>
        <span className="text-sm font-medium tabular-nums text-foreground">
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
    </div>
  );
}

export function SavingsCalculator() {
  const [monthlyClaims, setMonthlyClaims] = useState(180);
  const [avgReimbursement, setAvgReimbursement] = useState(850);
  const [rejectionRate, setRejectionRate] = useState(6);

  const savings = useMemo(
    () => computeSavings(monthlyClaims, avgReimbursement, rejectionRate),
    [monthlyClaims, avgReimbursement, rejectionRate]
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-primary/15 bg-surface shadow-[0_24px_48px_-28px_rgba(26,26,26,0.12)]">
      <div className="border-b border-border bg-background/70 px-5 py-4 sm:px-6">
        <p className="text-sm font-semibold tracking-tight text-foreground">
          Savings calculator
        </p>
        <p className="mt-1 text-body-sm text-foreground-muted">
          Estimate recovered revenue and staff time with cleaner claims.
        </p>
      </div>

      <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
        <div className="space-y-6">
          <SliderField
            label="Monthly claims submitted"
            value={monthlyClaims}
            min={50}
            max={500}
            step={10}
            format={(v) => v.toLocaleString()}
            onChange={setMonthlyClaims}
          />
          <SliderField
            label="Average reimbursement"
            value={avgReimbursement}
            min={200}
            max={2000}
            step={25}
            format={(v) => `$${v.toLocaleString()}`}
            onChange={setAvgReimbursement}
          />
          <SliderField
            label="Current rejection rate"
            value={rejectionRate}
            min={1}
            max={15}
            step={0.5}
            format={(v) => `${v.toFixed(1)}%`}
            onChange={setRejectionRate}
          />
        </div>

        <div className="flex flex-col justify-center rounded-xl border border-border bg-background p-5 sm:p-6">
          <p className="text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
            Your estimated impact
          </p>

          <div className="mt-5 space-y-6">
            <div>
              <p className="text-body-sm text-foreground-muted">
                Recovered revenue / year
              </p>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                $
                <AnimatedNumber
                  value={Math.round(savings.annualRevenueRecovered)}
                />
              </p>
              <p className="mt-1 text-caption text-foreground-subtle">
                ~
                {savings.claimsRecoveredPerMonth.toFixed(1)} fewer rejections per
                month
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <p className="text-body-sm text-foreground-muted">
                Staff time saved / year
              </p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-primary">
                <AnimatedNumber
                  value={Math.round(savings.annualHoursSaved)}
                  suffix=" hrs"
                />
              </p>
              <p className="mt-1 text-caption text-foreground-subtle">
                Target rejection rate ~{savings.improvedRate.toFixed(1)}% with
                Veridian
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
