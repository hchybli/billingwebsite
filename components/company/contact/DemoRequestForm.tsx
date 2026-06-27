"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useId,
  useState,
} from "react";

import { Button } from "@/components/ui/Button";
import {
  contactPageContent,
  locationOptions,
  pmsOptions,
} from "@/lib/company/contact";
import type { DemoFormField } from "@/lib/company/types";

const emptyForm: DemoFormField = {
  name: "",
  practiceName: "",
  email: "",
  phone: "",
  locations: "",
  pms: "",
  message: "",
};

type FormErrors = Partial<Record<keyof DemoFormField, string>>;

function validateForm(values: DemoFormField): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (values.practiceName.trim().length < 2) {
    errors.practiceName = "Please enter your practice name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.locations) {
    errors.locations = "Please select the number of locations.";
  }

  if (!values.pms) {
    errors.pms = "Please select your practice management system.";
  }

  if (values.message.length > 1000) {
    errors.message = "Message must be 1,000 characters or fewer.";
  }

  return errors;
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
};

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="form-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="form-hint">{hint}</p>
      ) : null}
    </div>
  );
}

export function DemoRequestForm() {
  const formId = useId();
  const { form } = contactPageContent;
  const [values, setValues] = useState<DemoFormField>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateField = useCallback(
    (field: keyof DemoFormField, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-h-[28rem] flex-col items-center justify-center rounded-2xl border border-primary/20 bg-surface px-6 py-12 text-center sm:px-10 sm:py-14"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-muted text-primary">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} aria-hidden />
        </div>
        <h2 className="mt-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {form.successTitle}
        </h2>
        <p className="mt-3 max-w-sm text-body-sm leading-relaxed text-foreground-muted sm:text-body">
          {form.successMessage}
        </p>
        <Link href={form.successAction.href} className="btn-primary mt-8">
          {form.successAction.label}
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-[0_24px_48px_-28px_rgba(26,26,26,0.1)] sm:p-8 lg:p-9">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        {form.title}
      </h2>
      <p className="mt-1.5 text-body-sm text-foreground-muted">
        Takes about 60 seconds. We&apos;ll follow up within one business day.
      </p>

      <form
        id={formId}
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={`${formId}-name`} label="Your name" error={errors.name}>
            <input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={`form-input ${errors.name ? "form-input-error" : ""}`}
              placeholder="Dr. Jane Smith"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            />
          </Field>

          <Field
            id={`${formId}-practice`}
            label="Practice name"
            error={errors.practiceName}
          >
            <input
              id={`${formId}-practice`}
              type="text"
              autoComplete="organization"
              value={values.practiceName}
              onChange={(e) => updateField("practiceName", e.target.value)}
              className={`form-input ${errors.practiceName ? "form-input-error" : ""}`}
              placeholder="Bright Smile Dental"
              aria-invalid={Boolean(errors.practiceName)}
              aria-describedby={
                errors.practiceName ? `${formId}-practice-error` : undefined
              }
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={`${formId}-email`} label="Email" error={errors.email}>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={`form-input ${errors.email ? "form-input-error" : ""}`}
              placeholder="you@practice.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formId}-email-error` : undefined}
            />
          </Field>

          <Field id={`${formId}-phone`} label="Phone" error={errors.phone}>
            <input
              id={`${formId}-phone`}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={`form-input ${errors.phone ? "form-input-error" : ""}`}
              placeholder="(555) 123-4567"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id={`${formId}-locations`}
            label="Number of locations"
            error={errors.locations}
          >
            <select
              id={`${formId}-locations`}
              value={values.locations}
              onChange={(e) => updateField("locations", e.target.value)}
              className={`form-input ${errors.locations ? "form-input-error" : ""}`}
              aria-invalid={Boolean(errors.locations)}
              aria-describedby={
                errors.locations ? `${formId}-locations-error` : undefined
              }
            >
              {locationOptions.map((option) => (
                <option key={option.value || "empty"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id={`${formId}-pms`}
            label="Practice management system"
            error={errors.pms}
          >
            <select
              id={`${formId}-pms`}
              value={values.pms}
              onChange={(e) => updateField("pms", e.target.value)}
              className={`form-input ${errors.pms ? "form-input-error" : ""}`}
              aria-invalid={Boolean(errors.pms)}
              aria-describedby={errors.pms ? `${formId}-pms-error` : undefined}
            >
              {pmsOptions.map((option) => (
                <option key={option.value || "empty"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          id={`${formId}-message`}
          label="Anything else? (optional)"
          error={errors.message}
          hint="Tell us about your current billing setup or biggest challenge."
        >
          <textarea
            id={`${formId}-message`}
            rows={4}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            className={`form-input resize-none ${errors.message ? "form-input-error" : ""}`}
            placeholder="We're looking to outsource billing for our two-location group..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          />
        </Field>

        <Button
          type="submit"
          variant="primary"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          {submitting ? "Sending..." : form.submitLabel}
        </Button>
      </form>
    </div>
  );
}
