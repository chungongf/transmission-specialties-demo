import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { HeroAppointmentForm } from "@/components/HeroAppointmentForm";
import { SampleNotice } from "@/components/SampleNotice";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { SAMPLE_SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title:
    "Transmission Specialties & Auto Repair | Transmission & Auto Repair in Sanford, FL",
  description:
    "Transmission diagnostics, transmission repair, and general auto service in Sanford, FL (1521 Dolgner Pl). Call (407) 321-0600 or request an appointment online.",
  path: "/",
});

const steps = [
  {
    number: "1",
    title: "Call or Request a Slot",
    body: "Share the vehicle and the symptom by phone, or use the demonstration appointment form on this site.",
  },
  {
    number: "2",
    title: "Thorough Diagnostic Check",
    body: "The shop inspects the concern first so the conversation starts with what the vehicle is actually doing.",
  },
  {
    number: "3",
    title: "Clear Repair Plan Before Work Begins",
    body: "Findings and the proposed next step are explained before repair work starts.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8 lg:py-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
              Sanford, FL · {SITE.addressLine}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-5xl">
              Transmission & Auto Repair Specialists in Sanford, FL
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              Focused transmission diagnostics, repair, and dependable general
              auto service at 1521 Dolgner Pl in Sanford.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/appointment/"
                className="tap-target inline-flex items-center justify-center rounded-md bg-cta px-5 text-sm font-bold text-white hover:bg-cta-hover"
              >
                Request Appointment
              </Link>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="tap-target inline-flex items-center justify-center rounded-md border border-white/20 px-5 text-sm font-bold text-white hover:bg-white/10"
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 hidden overflow-hidden rounded-2xl border border-white/10 lg:block">
              <SiteImage
                src="/images/hero-auto-bay.webp"
                alt="Placeholder showcase image of a vehicle raised on a lift in a clean auto repair bay"
                className="h-56 w-full object-cover md:h-72"
                priority
                width={1600}
                height={900}
              />
            </div>
            <p className="mt-2 hidden text-xs text-slate-400 lg:block">
              Showcase imagery is a placeholder and does not depict the shop.
            </p>
          </div>
          <HeroAppointmentForm />
          <div className="lg:hidden">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <SiteImage
                src="/images/hero-auto-bay.webp"
                alt="Placeholder showcase image of a vehicle raised on a lift in a clean auto repair bay"
                className="h-56 w-full object-cover"
                priority
                width={1600}
                height={900}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Showcase imagery is a placeholder and does not depict the shop.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SampleNotice>Sample Service List — To Be Confirmed with Owner</SampleNotice>
        <h2 className="mt-4 font-heading text-3xl font-bold text-charcoal">
          Core services preview
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted md:text-base">
          These categories are sample service items for this demonstration
          concept. Confirm the current service list with the shop owner.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SAMPLE_SERVICES.map((service) => (
            <article
              key={service.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <SiteImage
                src={service.image}
                alt={service.imageAlt}
                className="h-44 w-full object-cover"
                width={1200}
                height={900}
              />
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {service.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/services/"
            className="tap-target inline-flex items-center text-sm font-semibold text-cta hover:text-cta-hover"
          >
            View the sample services page
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-heading text-3xl font-bold text-charcoal">
            A straightforward 3-step shop process
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-workshop p-5"
              >
                <p className="font-heading text-3xl font-bold text-cta">
                  {step.number}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
            Local coverage
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold">
            Serving Sanford and Seminole County drivers
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            The shop is located at {SITE.fullAddress}. Nearby communities include
            Lake Mary, Longwood, Altamonte Springs, and Heathrow.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SITE.serviceArea.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
