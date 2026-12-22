import Link from "next/link";
import { SITE } from "@/lib/site";

export function CtaBand({
  title = "Ready to talk through a transmission or auto repair concern?",
  body = "Call the shop or send a demonstration appointment request. Real visitors should use the phone or email listed on this site.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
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
      </div>
    </section>
  );
}
