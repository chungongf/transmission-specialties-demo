"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isValidPhone, required } from "@/lib/forms";

type FormState = {
  name: string;
  phone: string;
  vehicle: string;
  issue: string;
  preferred: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  vehicle: "",
  issue: "",
  preferred: "",
};

export function HeroAppointmentForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!required(form.name)) nextErrors.name = "Enter your name.";
    if (!isValidPhone(form.phone)) {
      nextErrors.phone = "Enter a 10-digit phone number.";
    }
    if (!required(form.vehicle)) {
      nextErrors.vehicle = "Enter the vehicle year, make, and model.";
    }
    if (!required(form.issue)) {
      nextErrors.issue = "Describe the issue or service needed.";
    }
    if (!required(form.preferred)) {
      nextErrors.preferred = "Enter a preferred day and time.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(form);
    }
  }

  if (submitted) {
    return (
      <ConfirmationCard
        title="Appointment request recorded on this page"
        rows={[
          { label: "Name", value: submitted.name },
          { label: "Phone", value: submitted.phone },
          { label: "Vehicle", value: submitted.vehicle },
          { label: "Issue or service", value: submitted.issue },
          { label: "Preferred day / time", value: submitted.preferred },
        ]}
      />
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:p-5"
      noValidate
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cta">
        Request an Appointment
      </p>
      <h2 className="mt-2 font-heading text-xl font-bold text-charcoal">
        Tell the shop what the vehicle is doing
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        This form stays on this page. It does not send a message.
      </p>

      <div className="mt-4 grid gap-3">
        <Field
          id="hero-name"
          label="Name"
          value={form.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
          autoComplete="name"
        />
        <Field
          id="hero-phone"
          label="Phone"
          value={form.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
          inputMode="tel"
        />
        <Field
          id="hero-vehicle"
          label="Vehicle Year/Make/Model"
          value={form.vehicle}
          error={errors.vehicle}
          onChange={(value) => update("vehicle", value)}
        />
        <Field
          id="hero-issue"
          label="Issue or Service Needed"
          value={form.issue}
          error={errors.issue}
          onChange={(value) => update("issue", value)}
          multiline
        />
        <Field
          id="hero-preferred"
          label="Preferred Day/Time"
          value={form.preferred}
          error={errors.preferred}
          onChange={(value) => update("preferred", value)}
        />
      </div>

      <button
        type="submit"
        className="tap-target mt-4 inline-flex w-full items-center justify-center rounded-md bg-cta px-4 text-sm font-bold text-white hover:bg-cta-hover"
      >
        Request Appointment
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  autoComplete,
  inputMode,
  multiline = false,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "tel" | "text";
  multiline?: boolean;
}) {
  const className =
    "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-charcoal tap-target";

  return (
    <label className="block text-sm font-medium text-charcoal" htmlFor={id}>
      {label}
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${className} min-h-24`}
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={className}
          autoComplete={autoComplete}
          inputMode={inputMode}
        />
      )}
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
