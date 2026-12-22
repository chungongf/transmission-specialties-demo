import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { SampleNotice } from "@/components/SampleNotice";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { SERVICE_SECTIONS, WARNING_SIGNS } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Sample Services | Transmission Specialties & Auto Repair, Sanford, FL",
  description:
    "Sample transmission diagnostics, repair, fluid service, and general auto repair categories for Transmission Specialties & Auto Repair in Sanford, FL. Confirm the current list with the shop.",
  path: "services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sanford, FL"
        title="Transmission and auto repair services"
        description="Review the sample service categories below, then call the shop to confirm what is currently offered."
      />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-2xl border border-cta/30 bg-orange-50 p-5">
          <SampleNotice>Sample Service List — To Be Confirmed with Owner</SampleNotice>
          <p className="mt-3 text-sm leading-6 text-charcoal">
            This page does not list prices, warranty terms, or mileage claims.
            Every item is a placeholder for demonstration purposes and should be
            confirmed with the shop owner.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {SERVICE_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]"
            >
              <SiteImage
                src={section.image}
                alt={section.imageAlt}
                className="h-56 w-full object-cover md:h-full"
                width={1200}
                height={900}
              />
              <div className="p-5 md:p-7">
                <h2 className="font-heading text-2xl font-bold text-charcoal">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">{section.body}</p>
                <ul className="mt-4 space-y-2">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-6 text-charcoal"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cta" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-bold text-charcoal">
            Common transmission warning signs
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            These symptoms are general driver observations, not a diagnosis. If
            the vehicle is showing any of them, call the shop to discuss the next
            step.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {WARNING_SIGNS.map((sign) => (
              <li
                key={sign.title}
                className="rounded-2xl border border-slate-200 bg-workshop p-5"
              >
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {sign.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{sign.detail}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/appointment/"
            className="tap-target mt-8 inline-flex items-center justify-center rounded-md bg-cta px-5 text-sm font-bold text-white hover:bg-cta-hover"
          >
            Request Appointment
          </Link>
        </div>
      </section>

      <CtaBand
        title="Have a slipping, shifting, or warning-light concern?"
        body="Use the demonstration appointment page, or call the shop directly to describe the vehicle and the symptom."
      />
    </>
  );
}
