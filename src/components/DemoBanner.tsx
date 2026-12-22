import { SITE } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-cta text-white">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-[12px] font-semibold leading-4 tracking-wide sm:py-2.5 sm:text-sm sm:leading-5">
        {SITE.demoBanner}
      </p>
    </div>
  );
}
