import { SITE } from "@/lib/site";

type ConfirmationCardProps = {
  title: string;
  rows: { label: string; value: string }[];
};

export function ConfirmationCard({ title, rows }: ConfirmationCardProps) {
  return (
    <div
      className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cta">
        Demonstration confirmation
      </p>
      <h2 className="mt-2 font-heading text-2xl font-bold text-charcoal">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-muted">
        This is a demonstration concept. No appointment request or message was
        sent. Real visitors should call{" "}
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
        </a>
        .
      </p>
      <dl className="mt-5 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="rounded-lg bg-workshop px-3 py-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
              {row.label}
            </dt>
            <dd className="mt-1 text-sm text-charcoal">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
