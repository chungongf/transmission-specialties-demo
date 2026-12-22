import type { Metadata } from "next";
import { AppointmentForm } from "@/components/AppointmentForm";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title:
    "Request an Appointment | Transmission Specialties & Auto Repair, Sanford, FL",
  description:
    "Request a demonstration appointment for Transmission Specialties & Auto Repair in Sanford, FL. This form stays on the page. Call (407) 321-0600 to reach the shop.",
  path: "appointment/",
});

export default function AppointmentPage() {
  return (
    <>
      <PageIntro
        eyebrow="Appointment request"
        title="Request an appointment"
        description="Share the vehicle and the concern. This demonstration form validates on the page and then shows a confirmation card. It does not send a message."
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="rounded-2xl bg-navy p-6 text-white">
          <h2 className="font-heading text-2xl font-bold">Reach the shop directly</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Real visitors should call or email. The form on this page is part of
            the demonstration concept only.
          </p>
          <p className="mt-5 text-sm">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="tap-target inline-flex items-center font-semibold text-white underline-offset-4 hover:underline"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="tap-target inline-flex items-center break-all text-white underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-300">{SITE.fullAddress}</p>
        </aside>
        <AppointmentForm />
      </section>
    </>
  );
}
