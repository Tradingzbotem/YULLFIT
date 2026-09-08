import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['calorieTable'];

export function StepMark({
  n,
  active = false,
  done = false,
}: {
  n: 1 | 2 | 3;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <span
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-semibold ${
        active
          ? 'bg-[rgba(63,66,62,0.92)] text-white'
          : done
            ? 'border border-[rgba(63,66,62,0.35)] bg-[rgba(63,66,62,0.08)] text-[#3f423e]'
            : 'border border-[rgba(55,58,54,0.2)] bg-white/70 text-[#5a6458]'
      }`}
      aria-hidden
    >
      {done && !active ? '✓' : n}
    </span>
  );
}

export default function DiaryGuideSteps({
  copy,
  current,
}: {
  copy: Copy;
  current: 1 | 2 | 3;
}) {
  const steps = [
    { n: 1 as const, title: copy.step1Title, hint: copy.step1Hint },
    { n: 2 as const, title: copy.step2Title, hint: copy.step2Hint },
    { n: 3 as const, title: copy.step3Title, hint: copy.step3Hint },
  ];

  return (
    <div>
      <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">{copy.stepsLabel}</p>
      <ol className="mt-2 grid gap-2 sm:grid-cols-3">
        {steps.map((step) => {
          const active = current === step.n;
          const done = current > step.n;
          return (
            <li
              key={step.n}
              className={`rounded-[16px] border px-3 py-2.5 transition-[border-color,background-color,box-shadow] duration-300 ${
                active
                  ? 'calorie-step-focus'
                  : done
                    ? 'border-[rgba(63,66,62,0.16)] bg-[rgba(63,66,62,0.04)]'
                    : 'border-[rgba(55,58,54,0.1)] bg-white/35 opacity-70'
              }`}
            >
              <p className="flex items-center gap-2 text-[0.78rem] font-semibold tracking-tight text-[#2f312f]">
                <StepMark n={step.n} active={active} done={done} />
                {step.title}
              </p>
              <p className={`mt-1 text-[0.75rem] leading-relaxed ${active ? 'text-[#4a4e4a]' : 'text-[#5a6458]'}`}>
                {step.hint}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
