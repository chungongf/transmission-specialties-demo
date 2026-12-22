"use client";

import { FormEvent, useState } from "react";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { isValidEmail, isValidPhone, required } from "@/lib/forms";
import { CONCERN_OPTIONS } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  email: string;
  year: string;
  make: string;
  model: string;
  concern: string;
  description: string;
  preferredDate: string;
  preferredWindow: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  year: "",
  make: "",
  model: "",
  concern: "",
  description: "",
  preferredDate: "",
  preferredWindow: "",
};

export function AppointmentForm() {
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
    if (form.email.trim() && !isValidEmail(form.email)) {
      nextErrors.email = "Enter a valid email address or leave this blank.";
    }
    if (!required(form.year)) nextErrors.year = "Enter the vehicle year.";
    if (!required(form.make)) nextErrors.make = "Enter the vehicle make.";
    if (!required(form.model)) nextErrors.model = "Enter the vehicle model.";
    if (!required(form.concern)) nextErrors.concern = "Select a primary concern.";
    if (!required(form.description)) {
      nextErrors.description = "Describe the problem.";
    }
    if (!required(form.preferredDate)) {
      nextErrors.preferredDate = "Choose a preferred date.";
    }
    if (!required(form.preferredWindow)) {
      nextErrors.preferredWindow = "Choose a preferred time window.";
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
          {
            label: "Email",
            value: submitted.email.trim() ? submitted.email : "Not provided",
          },
          {
            label: "Vehicle",
            value: `${submitted.year} ${submitted.make} ${submitted.model}`,
          },
          { label: "Primary concern", value: submitted.concern },
          { label: "Problem description", value: submitted.description },
          {
            label: "Preferred date and time",
            value: `${submitted.preferredDate} · ${submitted.preferredWindow}`,
          },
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
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          id="appt-name"
          label="Name"
          value={form.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
          autoComplete="name"
        />
        <Field
          id="appt-phone"
          label="Phone"
          value={form.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
          inputMode="tel"
        />
        <Field
          id="appt-email"
          label="Email (optional)"
          value={form.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
          className="md:col-span-2"
        />
        <Field
          id="appt-year"
          label="Vehicle Year"
          value={form.year}
          error={errors.year}
          onChange={(value) => update("year", value)}
        />
        <Field
          id="appt-make"
          label="Vehicle Make"
          value={form.make}
          error={errors.make}
          onChange={(value) => update("make", value)}
        />
        <Field
          id="appt-model"
          label="Vehicle Model"
          value={form.model}
          error={errors.model}
          onChange={(value) => update("model", value)}
          className="md:col-span-2"
        />
        <label className="block text-sm font-medium text-charcoal md:col-span-2">
          Primary Concern
          <select
            value={form.concern}
            onChange={(event) => update("concern", event.target.value)}
            className="tap-target mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="">Select a concern</option>
            {CONCERN_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.concern ? (
            <span className="mt-1 block text-xs text-red-700">{errors.concern}</span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-charcoal md:col-span-2">
          Problem Description
          <textarea
            value={form.description}
            onChange={(event) => update("description", event.target.value)}
            className="mt-1 min-h-28 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
          />
          {errors.description ? (
            <span className="mt-1 block text-xs text-red-700">
              {errors.description}
            </span>
          ) : null}
        </label>
        <Field
          id="appt-date"
          label="Preferred Date"
          type="date"
          value={form.preferredDate}
          error={errors.preferredDate}
          onChange={(value) => update("preferredDate", value)}
        />
        <label className="block text-sm font-medium text-charcoal">
          Preferred Time Window
          <select
            value={form.preferredWindow}
            onChange={(event) => update("preferredWindow", event.target.value)}
            className="tap-target mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value="">Select a time window</option>
            <option value="Morning">Morning</option>
            <option value="Midday">Midday</option>
            <option value="Afternoon">Afternoon</option>
          </select>
          {errors.preferredWindow ? (
            <span className="mt-1 block text-xs text-red-700">
              {errors.preferredWindow}
            </span>
          ) : null}
        </label>
      </div>

      <button
        type="submit"
        className="tap-target mt-5 inline-flex w-full items-center justify-center rounded-md bg-cta px-4 text-sm font-bold text-white hover:bg-cta-hover md:w-auto"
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
  type = "text",
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "tel" | "text";
  type?: string;
  className?: string;
}) {
  return (
    <label className={`block text-sm font-medium text-charcoal ${className}`} htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="tap-target mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm"
        autoComplete={autoComplete}
        inputMode={inputMode}
      />
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
