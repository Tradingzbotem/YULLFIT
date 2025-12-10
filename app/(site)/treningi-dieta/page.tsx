// app/(site)/treningi-dieta/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
// Minimal inline SVG icons to replace lucide-react
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M11.645 20.91l-.007-.003-.022-.012a32.55 32.55 0 01-1.518-.89 52.32 52.32 0 01-4.106-2.868C3.4 15.036 1.5 12.682 1.5 9.955 1.5 7.614 3.368 5.75 5.7 5.75c1.36 0 2.693.561 3.6 1.54.907-.979 2.24-1.54 3.6-1.54 2.332 0 4.2 1.864 4.2 4.205 0 2.727-1.9 5.081-4.492 7.182a52.32 52.32 0 01-4.106 2.868 32.55 32.55 0 01-1.518.89l-.022.012-.007.003-.003.002a.75.75 0 01-.694 0l-.003-.002z" />
  </svg>
);
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
);
const DumbbellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M6.5 6.5l11 11" />
    <path d="M4 10l2.5-2.5M19.5 16.5L22 14" />
    <path d="M10 4l-2.5 2.5M16.5 19.5L14 22" />
  </svg>
);
const ArrowRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);
const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M5 3l1.5 3L10 7.5 6.5 9 5 12l-1.5-3L0 7.5 3.5 6 5 3zM19 11l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" />
  </svg>
);
import { useI18n } from "@/lib/i18n";

export default function TreningiDietaPage() {
  return (
    <main className="relative bg-[#0b0711] text-white">
      <HeaderIntro />
      <ForWhom />
      <WhatYouGet />
      <WeeklyPlan />
      <MealsShowcase />
      <PricingCompare />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className ?? ""}`}>
      {children}
    </section>
  );
}

function HeaderIntro() {
  const { t } = useI18n();
  return (
    <Section className="pt-20 sm:pt-28 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <Reveal className="md:col-span-7">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05]">{t("trainingDietPage.heroTitle")}</h1>
          <p className="mt-5 text-white/80 text-lg max-w-2xl">{t("trainingDietPage.heroSubtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/program/indywidualny-trening" className="btn btn-primary">
              {t("trainingDietPage.ctaTrain")} <ArrowRightIcon className="ml-1 h-4 w-4" />
            </Link>
            <Link href="/program/swiadome-odzywianie" className="btn btn-outline">
              {t("trainingDietPage.ctaDiet")}
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-6 text-white/70">
            <div className="flex items-center gap-2"><UsersIcon className="h-5 w-5 text-violet-300" /><span>{t("trainingDietPage.statClients")}</span></div>
            <div className="hidden sm:flex items-center gap-2"><HeartIcon className="h-5 w-5 text-rose-300" /><span>{t("trainingDietPage.statSupport")}</span></div>
          </div>
        </Reveal>
        <Reveal className="md:col-span-5" delay={60}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30">
            <Image
              src="/photos/hero.png"
              alt="YullFit — hero"
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function ForWhom() {
  const { t } = useI18n();
  const items = [
    { icon: <SparklesIcon className="h-6 w-6 text-violet-300" />, title: t("trainingDietPage.forWhom.i1.title"), desc: t("trainingDietPage.forWhom.i1.desc") },
    { icon: <DumbbellIcon className="h-6 w-6 text-violet-300" />, title: t("trainingDietPage.forWhom.i2.title"), desc: t("trainingDietPage.forWhom.i2.desc") },
    { icon: <HeartIcon className="h-6 w-6 text-violet-300" />, title: t("trainingDietPage.forWhom.i3.title"), desc: t("trainingDietPage.forWhom.i3.desc") },
  ];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("trainingDietPage.forWhomTitle")}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 60}>
            <article className="rounded-3xl border border-white/10 bg-white/5 p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-white/10 p-3">{it.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{it.title}</h3>
                  <p className="mt-1 text-white/75">{it.desc}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function WhatYouGet() {
  const { t } = useI18n();
  const { tv } = useI18n();
  const features = tv<string[]>("trainingDietPage.whatYouGet") ?? [];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("trainingDietPage.whatYouGetTitle")}</h2>
      </Reveal>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <Reveal key={f} delay={i * 50}>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
              <div className="flex items-start gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 text-violet-300" />
                <p className="text-white/85">{f}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function WeeklyPlan() {
  const { t, tv } = useI18n();
  const w = tv<Record<string, { d: string; p: string }>>("trainingDietPage.weekly");
  const days = w ? [w.mon, w.tue, w.wed, w.thu, w.fri, w.sat, w.sun] : [];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("trainingDietPage.weeklyPlanTitle")}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {days.map((d, i) => (
          <Reveal key={d.d} delay={i * 40}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm text-white/60">{d.d}</div>
              <div className="mt-1 font-semibold">{d.p}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function MealsShowcase() {
  const { t } = useI18n();
  const meals = [
    { name: t("trainingDietPage.meals.salad.name"), note: t("trainingDietPage.meals.salad.note"), image: "/photos/sałatka.png", alt: t("trainingDietPage.meals.salad.alt") },
    { name: t("trainingDietPage.meals.lunch.name"), note: t("trainingDietPage.meals.lunch.note"), image: "/photos/obiad.png", alt: t("trainingDietPage.meals.lunch.alt") },
    { name: t("trainingDietPage.meals.sweets.name"), note: t("trainingDietPage.meals.sweets.note"), image: "/photos/zdrowe słodkości.png", alt: t("trainingDietPage.meals.sweets.alt") },
  ];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("trainingDietPage.mealsTitle")}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.map((m, i) => (
          <Reveal key={m.name} delay={i * 40}>
            <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
              <div className="relative aspect-[4/3] w-full">
                <Image src={m.image} alt={m.alt} fill className="object-cover" sizes="(min-width: 1024px) 420px, 90vw" />
              </div>
              <div className="p-5">
                <div className="font-semibold">{m.name}</div>
                <div className="mt-1 text-white/70 text-sm">{m.note}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function PricingCompare() {
  const { t } = useI18n();
  const plans = [
    {
      name: t("landing.programs.cards.training.name"),
      badge: t("landing.programs.badge.premium"),
      price: 49,
      features: [
        t("landing.programs.cards.training.features.f1"),
        t("landing.programs.cards.training.features.f2"),
        t("landing.programs.cards.training.features.f3"),
      ],
      href: "/program/indywidualny-trening",
    },
    {
      name: t("landing.programs.cards.nutrition.name"),
      badge: t("landing.programs.badge.standard"),
      price: 39,
      features: [
        t("landing.programs.cards.nutrition.features.f1"),
        t("landing.programs.cards.nutrition.features.f2"),
        t("landing.programs.cards.nutrition.features.f3"),
      ],
      href: "/program/swiadome-odzywianie",
    },
  ];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">{t("trainingDietPage.pricingTitle")}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 60}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-lg transition hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(139,92,246,0.5)]">
              <div className="absolute right-4 top-4 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
                {p.badge}
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold">{p.name}</h3>
                <ul className="mt-5 space-y-2 text-white/85">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-3xl font-extrabold">
                  €{p.price} <span className="text-sm font-medium text-white/60">{t("trainingDietPage.onceSuffix")}</span>
                </div>
                <Link href={p.href} className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 font-semibold shadow-lg shadow-violet-600/30 transition hover:bg-violet-500">
                  {t("trainingDietPage.chooseProgram")}
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  const { t, tv } = useI18n();
  const faq = tv<Record<string, { q: string; a: string }>>("trainingDietPage.faq");
  const qa = faq ? [faq.q1, faq.q2, faq.q3] : [];
  return (
    <Section className="py-16">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("trainingDietPage.faqTitle")}</h2>
      </Reveal>
      <div className="mt-6 space-y-4">
        {qa.map((item, i) => (
          <Reveal key={item.q} delay={i * 40}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="font-semibold">{item.q}</div>
              <div className="mt-1 text-white/75">{item.a}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FinalCTA() {
  const { t } = useI18n();
  return (
    <Section className="py-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 p-8">
        <div aria-hidden className="absolute -z-10 right-10 top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <h3 className="text-2xl sm:text-3xl font-extrabold">{t("trainingDietPage.finalTitle")}</h3>
        <p className="mt-2 max-w-2xl text-white/80">{t("trainingDietPage.finalDesc")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/program/indywidualny-trening" className="btn btn-primary">
            {t("trainingDietPage.ctaTrain")}
          </Link>
          <Link href="/program/swiadome-odzywianie" className="btn btn-outline">
            {t("trainingDietPage.ctaDiet")}
          </Link>
        </div>
      </div>
    </Section>
  );
}

