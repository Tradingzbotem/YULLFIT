export default function PanelSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="landing-glass-form rounded-[28px] border p-5 sm:p-8">
      <h2 className="text-[1.35rem] font-semibold tracking-tight text-white">{title}</h2>
      <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-relaxed text-white/75">{hint}</p>
      <div className="landing-form-column mt-6 rounded-[22px] border p-5 sm:p-7">{children}</div>
    </section>
  );
}
