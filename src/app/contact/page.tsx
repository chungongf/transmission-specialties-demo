import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { SampleNotice } from "@/components/SampleNotice";
import { pageMetadata } from "@/lib/metadata";
import { SAMPLE_HOURS, SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact | Transmission Specialties & Auto Repair, Sanford, FL",
  description:
    "Contact Transmission Specialties & Auto Repair at 1521 Dolgner Pl, Sanford, FL 32771. Call (407) 321-0600 or email transmissionspecialties@gmail.com.",
  path: "contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Call, email, or visit the Sanford shop"
        description="Use the verified phone, email, and address below. Sample hours on this page are placeholders to be confirmed."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div className="space-y-5">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-charcoal">Phone</h2>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="tap-target mt-2 inline-flex items-center text-lg font-semibold text-cta hover:text-cta-hover"
            >
              {SITE.phoneDisplay}
            </a>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-charcoal">Email</h2>
            <a
              href={`mailto:${SITE.email}`}
              className="tap-target mt-2 inline-flex items-center break-all text-lg font-semibold text-cta hover:text-cta-hover"
            >
              {SITE.email}
            </a>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-charcoal">Address</h2>
            <p className="mt-2 text-base text-charcoal">{SITE.fullAddress}</p>
            <a
              href={SITE.mapsDirectionsUrl}
              className="tap-target mt-3 inline-flex items-center text-sm font-semibold text-cta hover:text-cta-hover"
              target="_blank"
              rel="noreferrer"
            >
              Open Google Maps directions
            </a>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <SampleNotice>Sample Hours — To Be Confirmed</SampleNotice>
            <ul className="mt-4 space-y-2">
              {SAMPLE_HOURS.map((row) => (
                <li
                  key={row.day}
                  className="flex items-center justify-between gap-4 text-sm text-charcoal"
                >
                  <span>{row.day}</span>
                  <span className="font-medium">{row.hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-muted">
              These hours are sample placeholders for the demonstration concept.
              Call {SITE.phoneDisplay} to confirm current shop hours.
            </p>
          </article>
        </div>

        <div className="space-y-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Map centered on 1521 Dolgner Pl, Sanford, FL 32771"
              src={SITE.mapsEmbedUrl}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
