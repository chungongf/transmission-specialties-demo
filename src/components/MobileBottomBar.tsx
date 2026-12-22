import Link from "next/link";
import { SITE } from "@/lib/site";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="tap-target inline-flex items-center justify-center rounded-md bg-white px-3 text-sm font-bold text-navy"
        >
          Call {SITE.phoneDisplay}
        </a>
        <Link
          href="/appointment/"
          className="tap-target inline-flex items-center justify-center rounded-md bg-cta px-3 text-sm font-bold text-white hover:bg-cta-hover"
        >
          Request Appointment
        </Link>
      </div>
    </div>
  );
}
