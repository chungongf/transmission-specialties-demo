import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-bold text-white">{SITE.name}</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {SITE.fullAddress}
          </p>
          <p className="mt-3 text-sm">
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
        </div>

        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Pages
          </p>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target inline-flex items-center text-sm text-slate-200 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Service area
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Sanford, Lake Mary, Longwood, Altamonte Springs, Heathrow, and
            Seminole County, FL.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-sm font-semibold text-white">
            Independent website demonstration concept
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            This website is an independent demonstration concept prepared for
            demonstration purposes only. It is not affiliated with or endorsed
            by Transmission Specialties & Auto Repair. Any sample service items,
            hours, or showcase imagery are placeholders to be confirmed with the
            shop owner. For real shop contact, call{" "}
            <a
              href={`tel:${SITE.phoneTel}`}
              className="font-semibold text-white underline-offset-4 hover:underline"
            >
              {SITE.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold text-white underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
