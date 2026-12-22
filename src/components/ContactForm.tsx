"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isValidPhone, required } from "@/lib/forms";

type FormState = {
  name: string;
  phone: string;
  vehicle: string;
  problem: string;
  preferredTime: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  vehicle: "",
  problem: "",
  preferredTime: "",
};

export function ContactForm() {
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
    if (!required(form.vehicle)) nextErrors.vehicle = "Enter the vehicle.";
    if (!required(form.problem)) nextErrors.problem = "Describe the problem.";
    if (!required(form.preferredTime)) {
      nextErrors.preferredTime = "Enter a preferred time.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(form);
    }
  }

  if (submitted) {
    return (
      <ConfirmationCard
        title="Inquiry recorded on this page"
        rows={[
          { label: "Name", value: submitted.name },
          { label: "Phone", value: submitted.phone },
          { label: "Vehicle", value: submitted.vehicle },
          { label: "Problem", value: submitted.problem },
          { label: "Preferred time", value: submitted.preferredTime },
        ]}
      />
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
      noValidate
    >
      <h2 className="font-heading text-2xl font-bold text-charcoal">
        Appointment or contact inquiry
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        This form stays on this page. It does not send a message.
      </p>
      <div className="mt-5 grid gap-4">
        <Field
          id="contact-name"
          label="Name"
          value={form.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
        />
        <Field
          id="contact-phone"
          label="Phone"
          value={form.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
          inputMode="tel"
        />
        <Field
          id="contact-vehicle"
          label="Vehicle"
          value={form.vehicle}
          error={errors.vehicle}
          onChange={(value) => update("vehicle", value)}
        />
        <label className="block text-sm font-medium text-charcoal">
          Problem
          <textarea
            value={form.problem}
            onChange={(event) => update("problem", event.target.value)}
            className="mt-1 min-h-28 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
          />
          {errors.problem ? (
            <span className="mt-1 block text-xs text-red-700">{errors.problem}</span>
          ) : null}
        </label>
        <Field
          id="contact-time"
          label="Preferred Time"
          value={form.preferredTime}
          error={errors.preferredTime}
          onChange={(value) => update("preferredTime", value)}
        />
      </div>
      <button
        type="submit"
        className="tap-target mt-5 inline-flex w-full items-center justify-center rounded-md bg-cta px-4 text-sm font-bold text-white hover:bg-cta-hover md:w-auto"
      >
        Send Inquiry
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
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  inputMode?: "tel" | "text";
}) {
  return (
    <label className="block text-sm font-medium text-charcoal" htmlFor={id}>
      {label}
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="tap-target mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
        inputMode={inputMode}
      />
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
