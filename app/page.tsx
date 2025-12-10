"use client";

// app/page.tsx — Nowy, pełny landing page (HERO, Dlaczego, Jak to działa, Programy, Opinie, Blog, CTA, Stopka)
// Next.js 15 (App Router) + React 19 + Tailwind v4

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import CertificateCard from "@/components/CertificateCard";
import { useI18n } from "@/lib/i18n";

const Section: React.FC<React.PropsWithChildren<{ id?: string; className?: string }>> = ({ id, className, children }) => (
  <section id={id} className={`relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className ?? ""}`}>
    {children}
  </section>
);

export default function Page() {
  return (
    <main className="relative overflow-hidden bg-[#12061f] text-white">
      <AnimatedBackdrop />

      <Hero />
      <Section className="py-16 md:py-24">
        <CertificateCard />
      </Section>
      <WhyYullFit />
      <HowItWorks />
      <ProgramsShowcase />
      <BlogTeasers />
      <CommunityCTA />
      <Footer />
    </main>
  );
}
// Inline SVG icons to avoid external icon library issues on Windows installs
function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function HeartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.645 20.91l-.007-.003-.022-.012a32.55 32.55 0 01-1.518-.89 52.32 52.32 0 01-4.106-2.868C3.4 15.036 1.5 12.682 1.5 9.955 1.5 7.614 3.368 5.75 5.7 5.75c1.36 0 2.693.561 3.6 1.54.907-.979 2.24-1.54 3.6-1.54 2.332 0 4.2 1.864 4.2 4.205 0 2.727-1.9 5.081-4.492 7.182a52.32 52.32 0 01-4.106 2.868 32.55 32.55 0 01-1.518.89l-.022.012-.007.003-.003.002a.75.75 0 01-.694 0l-.003-.002z" />
    </svg>
  );
}

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.48 3.5a.75.75 0 011.04 0l2.396 2.42 3.348.513a.75.75 0 01.412 1.28l-2.42 2.396.572 3.33a.75.75 0 01-1.09.79L12 12.9l-3.238 1.33a.75.75 0 01-1.09-.79l.572-3.33-2.42-2.396a.75.75 0 01.412-1.28l3.348-.513L11.48 3.5z" />
    </svg>
  );
}

function BoltIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7z" />
    </svg>
  );
}

function DocumentIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 3h6l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M13 3v6h6" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  );
}


function Hero() {
  const { t } = useI18n();
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10">
        <div className="hero-animated-bg" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-violet-900/50 via-fuchsia-900/30 to-indigo-900/40" />
        <div aria-hidden className="absolute inset-0 bg-white/5" />
        {/* No figure image on the right */}
      </div>

      <Section className="pt-24 sm:pt-28 md:pt-32 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Heading + CTA */}
          <Reveal className="md:col-span-7">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05]">
              {t("landing.hero.title")}
            </h1>
            <p className="mt-5 text-white/80 text-lg max-w-2xl">
              {t("landing.hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#programy" className="btn btn-primary">
                {t("landing.hero.primaryCta")} <ArrowRightIcon className="ml-1 h-4 w-4" />
              </Link>
              <Link href="#dlaczego" className="btn btn-outline">
                {t("landing.hero.secondaryCta")}
              </Link>
              <Link href="/treningi-dieta" className="btn btn-outline">
                {t("landing.hero.offerCta")}
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-white/70">
              <div className="flex items-center gap-2">
                <StarIcon className="h-5 w-5 text-yellow-400" />
                <span>{t("landing.hero.stat1")}</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <HeartIcon className="h-5 w-5 text-rose-400" />
                <span>{t("landing.hero.stat2")}</span>
              </div>
            </div>
          </Reveal>
          {/* Hero image */}
          <div className="md:col-span-5 relative">
            {/* Subtelny glow za kartą zdjęcia */}
            <div aria-hidden className="absolute -z-10 right-4 top-6 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/20 shadow-lg photo-unify photo-overlay-warm photo-grain">
              <Image
                src="/photos/hero.png"
                alt="YullFit — hero"
                fill
                priority
                sizes="(min-width: 1024px) 520px, (min-width: 768px) 45vw, 90vw"
                className="object-cover object-center"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

function CertificateBanner() {
  return (
    <Section className="pt-2 pb-6">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-violet-600/15 to-fuchsia-600/15 px-5 py-4 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-3 sm:gap-4">
          {/* Tytuł wyśrodkowany */}
          <div className="flex items-center justify-center gap-3">
            <div className="rounded-xl bg-white/10 p-2">
              <DocumentIcon className="h-6 w-6 text-violet-300" />
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-center">
              Certyfikat YullFit w pakiecie 99 €
            </h3>
          </div>

          {/* Lista korzyści + CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex-1">
              <ul className="text-sm sm:text-base text-white/90 list-disc list-inside space-y-1">
                <li>Potwierdza zdobytą wiedzę z modułów</li>
                <li>Świetny dodatek do CV/LinkedIn</li>
                <li>PDF gotowy do pobrania i udostępnienia</li>
              </ul>
            </div>
            <div className="sm:ml-auto">
              <Link href="/konto/logowanie" className="btn btn-primary inline-flex items-center gap-2">
                Rozpoczynam
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function WhyYullFit() {
  const { t } = useI18n();
  const items = [
    {
      icon: <StarIcon className="h-6 w-6 text-violet-300" />,
      title: t("landing.why.items.simplicity.title"),
      desc: t("landing.why.items.simplicity.desc"),
    },
    {
      icon: <BoltIcon className="h-6 w-6 text-violet-300" />,
      title: t("landing.why.items.fit.title"),
      desc: t("landing.why.items.fit.desc"),
    },
    {
      icon: <HeartIcon className="h-6 w-6 text-violet-300" />,
      title: t("landing.why.items.relationship.title"),
      desc: t("landing.why.items.relationship.desc"),
    },
  ];
  return (
    <Section id="dlaczego" className="py-20">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("landing.why.title")}</h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

function HowItWorks() {
  const { t } = useI18n();
  const steps = [
    {
      title: t("landing.how.steps.s1.title"),
      desc: t("landing.how.steps.s1.desc"),
    },
    { title: t("landing.how.steps.s2.title"), desc: t("landing.how.steps.s2.desc") },
    { title: t("landing.how.steps.s3.title"), desc: t("landing.how.steps.s3.desc") },
  ];
  return (
    <Section className="py-20">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("landing.how.title")}</h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 60}>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
              <div className="text-sm text-white/60">{t("landing.how.stepLabel")} {i + 1}</div>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-white/75">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProgramsShowcase() {
  const { t } = useI18n();
  const programs = [
    {
      name: t("landing.programs.cards.training.name"),
      subtitle: t("landing.programs.cards.training.subtitle"),
      desc: t("landing.programs.cards.training.desc"),
      price: 49,
      badge: t("landing.programs.badge.premium"),
      features: [
        t("landing.programs.cards.training.features.f1"),
        t("landing.programs.cards.training.features.f2"),
        t("landing.programs.cards.training.features.f3"),
        t("landing.programs.cards.training.features.f4"),
        t("landing.programs.cards.training.features.f5"),
      ],
      href: "/program/indywidualny-trening",
      image: "/images/program-premium.jpg",
    },
    {
      name: t("landing.programs.cards.nutrition.name"),
      subtitle: t("landing.programs.cards.nutrition.subtitle"),
      desc: t("landing.programs.cards.nutrition.desc"),
      price: 39,
      badge: t("landing.programs.badge.standard"),
      features: [
        t("landing.programs.cards.nutrition.features.f1"),
        t("landing.programs.cards.nutrition.features.f2"),
        t("landing.programs.cards.nutrition.features.f3"),
        t("landing.programs.cards.nutrition.features.f4"),
        t("landing.programs.cards.nutrition.features.f5"),
      ],
      href: "/program/swiadome-odzywianie",
      image: "/images/program-standard.jpg",
    },
  ];

  return (
    <Section id="programy" className="py-16 sm:py-20">
      <Reveal>
        <h2 className="mb-10 text-3xl font-extrabold sm:text-4xl text-center">{t("landing.programs.title")}</h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {programs.map((p, i) => (
          <Reveal key={p.name} delay={i * 50}>
            <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-lg transition hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(139,92,246,0.5)]`}>
              {/* Badge Premium / Standard */}
              <div className="absolute right-4 top-4 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
                {p.badge}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-extrabold">{p.name}</h3>
                  <p className="mt-1 text-lg text-violet-300">{p.subtitle}</p>
                  <p className="mt-3 text-white/70">{p.desc}</p>

                  <ul className="mt-6 space-y-2 text-white/80">
                    {p.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 text-violet-300" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 text-3xl font-extrabold">
                    €{p.price}{" "}
                    <span className="text-sm font-medium text-white/60">{t("landing.programs.priceSuffix")}</span>
                  </div>

                  <Link
                    href={p.href}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 font-semibold shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
                  >
                    {t("landing.programs.detailsCta")}
                  </Link>
                </div>

                {/* Obrazek po prawej */}
                {i === 0 ? (
                  <div className="relative hidden md:block min-h-60 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30">
                    <Image src={'/photos/zdjęcie na stronę główną.png'} alt={p.name} fill className="object-cover" sizes="(min-width: 1024px) 520px, 90vw" />
                  </div>
                ) : (
                  <div className="relative hidden md:block min-h-60">
                    <div className="grid grid-cols-2 gap-2 h-full p-2">
                      <div className="relative min-h-60 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30">
                        <Image src={'/photos/sałatka.png'} alt="Sałatka — zdrowe odżywianie" fill className="object-cover" sizes="(min-width: 1024px) 260px, 45vw" />
                      </div>
                      <div className="relative min-h-60 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30">
                        <Image src={'/photos/obiad.png'} alt="Zdrowy obiad — zdrowe odżywianie" fill className="object-cover" sizes="(min-width: 1024px) 260px, 45vw" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function BlogTeasers() {
  const { t } = useI18n();
  const posts = [
    { title: t("landing.blog.posts.p1"), href: "/motywacja" },
    { title: t("landing.blog.posts.p2"), href: "/przepisy" },
    { title: t("landing.blog.posts.p3"), href: "/motywacja" },
  ];
  return (
    <Section className="py-20">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{t("landing.blog.title")}</h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 50}>
            <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <Link href={p.href} className="mt-3 inline-flex items-center gap-1 link-underline">
                {t("landing.blog.read")} <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function CommunityCTA() {
  const { t } = useI18n();
  return (
    <Section className="py-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 p-8">
        <div aria-hidden className="absolute -z-10 right-10 top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <h3 className="text-2xl sm:text-3xl font-extrabold reveal-start reveal-in">{t("landing.community.title")}</h3>
        <p className="mt-2 max-w-2xl text-white/80 reveal-start reveal-in" style={{ transition: "opacity 600ms ease-out 40ms, transform 600ms ease-out 40ms" }}>
          {t("landing.community.desc")}
        </p>
        <form className="mt-6 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 reveal-start reveal-in" style={{ transition: "opacity 600ms ease-out 80ms, transform 600ms ease-out 80ms" }}>
          <input
            aria-label="Email"
            type="email"
            placeholder={t("landing.community.emailPlaceholder")}
            className="rounded-full border border-white/20 bg-black/20 px-4 py-3 outline-none"
          />
          <button type="submit" className="btn btn-primary">{t("landing.community.submit")}</button>
        </form>
      </div>
    </Section>
  );
}

// Footer moved to shared component

function AnimatedBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-24 right-32 h-[28rem] w-[28rem] rounded-full bg-[#7e3ff2]/20 blur-3xl" />
      <div className="absolute top-1/3 left-[-6rem] h-[24rem] w-[24rem] rounded-full bg-fuchsia-500/10 blur-[100px]" />
    </div>
  );
}


