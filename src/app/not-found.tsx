import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-heading text-3xl font-bold text-charcoal">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        This demonstration page is not available. Return home, or call{" "}
        <a
          href={`tel:${SITE.phoneTel}`}
          className="font-semibold text-charcoal underline-offset-4 hover:underline"
        >
          {SITE.phoneDisplay}
        </a>
        .
      </p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex items-center justify-center rounded-md bg-cta px-5 text-sm font-bold text-white hover:bg-cta-hover"
      >
        Back to home
      </Link>
    </section>
  );
}
