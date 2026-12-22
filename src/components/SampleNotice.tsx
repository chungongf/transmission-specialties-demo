type SampleNoticeProps = {
  children: string;
};

export function SampleNotice({ children }: SampleNoticeProps) {
  return (
    <p className="inline-flex max-w-full rounded-2xl border border-cta/30 bg-orange-50 px-3 py-1.5 text-xs font-semibold uppercase leading-5 tracking-[0.12em] text-cta-hover">
      {children}
    </p>
  );
}
