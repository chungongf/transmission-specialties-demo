import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About the Shop | Transmission Specialties & Auto Repair, Sanford, FL",
  description:
    "Learn about Transmission Specialties & Auto Repair at 1521 Dolgner Pl, Sanford, FL 32771, with a local focus on Sanford and Seminole County drivers.",
  path: "about/",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the shop"
        title="A Sanford shop focused on clear diagnosis and direct communication"
        description="Transmission Specialties & Auto Repair is located at 1521 Dolgner Pl, Sanford, FL 32771, and serves drivers from Sanford and nearby Seminole County communities."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SiteImage
            src="/images/sanford-shop-about.webp"
            alt="Placeholder showcase image of a modest independent auto repair building with two service bays"
            className="h-72 w-full rounded-2xl object-cover"
            width={1600}
            height={900}
          />
          <p className="mt-2 text-xs text-muted">
            Showcase imagery is a placeholder and does not depict the shop at
            1521 Dolgner Pl.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-3xl font-bold text-charcoal">
            Local repair work, explained in plain language
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted md:text-base">
            This demonstration concept presents the shop as a neighborhood
            transmission and auto repair location for Sanford, Lake Mary,
            Longwood, Altamonte Springs, Heathrow, and the rest of Seminole
            County. Drivers can call, describe the vehicle, and ask what the
            shop needs in order to inspect the concern.
          </p>
          <p className="mt-4 text-sm leading-7 text-muted md:text-base">
            The approach shown here is diagnostic-first: look at the symptom,
            inspect the vehicle, then discuss a repair plan before work begins.
            This page does not invent a founding year, staff biographies, or
            customer testimonials.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-workshop p-5">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              Shop location
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">{SITE.fullAddress}</p>
            <a
              href={SITE.mapsDirectionsUrl}
              className="tap-target mt-3 inline-flex items-center text-sm font-semibold text-cta hover:text-cta-hover"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-workshop p-5">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              Diagnostic-first approach
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Transmission concerns are easier to discuss after the vehicle has
              been checked. The demonstration site keeps that sequence simple:
              inspect, explain, then plan.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-workshop p-5">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              Direct communication
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Call{" "}
              <a
                href={`tel:${SITE.phoneTel}`}
                className="font-semibold text-charcoal underline-offset-4 hover:underline"
              >
                {SITE.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-charcoal underline-offset-4 hover:underline"
              >
                {SITE.email}
              </a>{" "}
              to reach the shop.
            </p>
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
