"use client";

// app/page.tsx — Landing YullFit (PL / EN / RU)
import type { ReactNode } from "react";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Dumbbell,
  Heart,
  Leaf,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  TriangleAlert,
  User,
  UserPlus,
  Users,
  Utensils,
} from "lucide-react";
import { getLandingCopy, type LandingPackage } from "@/lib/landing-copy";
import { landingHref, parseLandingLang, type LandingLang } from "@/lib/landing-locale";

const sectionPad = "w-full px-4 sm:px-6 lg:px-8";
const textMuted = "text-white/75";

const helpIcons = [Dumbbell, Users, Leaf, Heart, UserPlus, User] as const;
const inclusionIcons = [Utensils, MessageCircle, Heart] as const;
const ruleIcons = [Clock, User, CalendarCheck, TriangleAlert] as const;

function EmphasizedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function PricingPackGrid({
  packs,
  badge,
  featuredIndex,
  lang,
}: {
  packs: [LandingPackage, LandingPackage, LandingPackage];
  badge?: string;
  featuredIndex?: number;
  lang: LandingLang;
}) {
  return (
    <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
      {packs.map((p, idx) => {
        const featured = idx === featuredIndex;
        return (
          <article
            key={p.name}
            className={`landing-package-card relative flex flex-col rounded-[26px] px-6 pb-7 pt-11 sm:px-7 sm:pb-8 sm:pt-12 ${
              featured
                ? "landing-package-featured border transition-shadow duration-300 lg:-translate-y-1 lg:scale-[1.02] lg:hover:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.28)]"
                : "landing-card-tilt py-9 transition-[box-shadow,transform,border-color] duration-300 sm:py-10"
            } `}
          >
            {featured && badge ? (
              <span className="landing-package-badge absolute left-1/2 top-0 z-[1] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[0.65rem] font-medium tracking-wide backdrop-blur-sm">
                {badge}
              </span>
            ) : null}
            <h3 className="landing-package-name text-[0.78rem] font-semibold uppercase tracking-[0.12em]">{p.name}</h3>
            <p className="landing-package-price mt-4 text-xl font-semibold tracking-tight">{p.price}</p>
            <p className="landing-package-unit mt-1.5 text-[0.75rem] font-medium tracking-wide">{p.unit}</p>
            <ul className="landing-package-list mt-5 flex flex-1 flex-col gap-2.5 border-t pt-5">
              {p.items.map((item) => (
                <li key={item} className="landing-package-item flex items-start gap-2.5 text-[0.8125rem] leading-snug">
                  <span className="landing-package-check mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={landingHref(lang, "kontakt")}
              className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-full py-3 text-[0.8125rem] font-semibold sm:text-[0.84375rem] ${
                featured ? "landing-btn-primary text-white" : "landing-package-btn-ghost"
              }`}
            >
              {p.cta}
            </Link>
          </article>
        );
      })}
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/** Ikony sekcji „Dla kogo” — inline SVG (ostre na każdym DPI, bez zależności od plików / Image). */
function ForWhoCardIcon({ index }: { index: number }) {
  const box = "h-11 w-11 sm:h-12 sm:w-12";
  const stroke = 1.15;
  const line = "currentColor";
  const soft = "rgba(235, 235, 230, 0.12)";
  const softMid = "rgba(235, 235, 230, 0.18)";
  const softLight = "rgba(235, 235, 230, 0.14)";
  const softFill = "rgba(235, 235, 230, 0.88)";
  if (index === 0) {
    return (
      <svg className={box} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
          d="M10 34c5-10 11-16 18-16s13 6 18 16"
          stroke={line}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          opacity={0.82}
        />
        <circle cx="16" cy="22" r="5" fill={soft} stroke={line} strokeWidth={1.05} />
        <circle cx="24" cy="18" r="5.5" fill={softMid} stroke={line} strokeWidth={1.05} />
        <circle cx="32" cy="24" r="4.5" fill={soft} stroke={line} strokeWidth={1.05} />
        <path d="M17 30l5-4M24 24.5l5-3.5M29 28l4-3" stroke={line} strokeWidth={1} strokeLinecap="round" opacity={0.9} />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className={box} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
          d="M8 30c5-7 11-11 16-11s11 4 16 11"
          stroke={line}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          opacity={0.85}
        />
        <rect x="12" y="14" width="9" height="12" rx="2.5" fill={soft} stroke={line} strokeWidth={1.05} />
        <rect x="19.5" y="17" width="9" height="12" rx="2.5" fill={softMid} stroke={line} strokeWidth={1.05} />
        <rect x="27" y="15" width="9" height="12" rx="2.5" fill={soft} stroke={line} strokeWidth={1.05} />
        <circle cx="24" cy="10" r="2.8" fill={softFill} stroke={line} strokeWidth={1} />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg className={box} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
          fill={soft}
          stroke={line}
          strokeWidth={1.05}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 38v-6c0-2.4 1.8-4.3 4-4.8"
        />
        <circle cx="15" cy="21" r="3.5" fill={softLight} stroke={line} strokeWidth={1.05} />
        <path
          fill={softLight}
          stroke={line}
          strokeWidth={1.05}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M25 38v-5.5c0-2.1 1.6-3.9 3.6-4.3"
        />
        <circle cx="29.5" cy="22" r="3.5" fill={softMid} stroke={line} strokeWidth={1.05} />
        <path
          stroke={line}
          strokeWidth={1.05}
          strokeLinecap="round"
          opacity={0.88}
          d="M19 17.5c3 2 8 2 11 0"
        />
        <path stroke={line} strokeWidth={1} strokeLinecap="round" opacity={0.8} d="M9 40h30" />
      </svg>
    );
  }
  return (
    <svg className={box} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path
        fill="none"
        stroke={line}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 38c2-14 4.5-20 6.5-23S29 12 31 12s3.5 1.5 5.5 5 4.5 12 6.5 26"
      />
      <path
        fill="none"
        stroke={line}
        strokeWidth={1}
        strokeLinecap="round"
        d="M22 15c2.5-2 6-2.5 9-1"
        opacity={0.9}
      />
      <circle cx="31" cy="13" r="1.4" fill={softFill} opacity={0.92} />
      <ellipse cx="24" cy="40" rx="11" ry="1.6" fill={soft} />
    </svg>
  );
}

function Section({
  id,
  className = "",
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  as?: "section" | "div";
}) {
  return (
    <Tag id={id} className={`${sectionPad} ${className}`}>
      {children}
    </Tag>
  );
}

function SectionHeading({
  children,
  label,
  subtitle,
}: {
  children: ReactNode;
  label?: string;
  subtitle?: string;
}) {
  return (
    <div className="landing-section-intro mb-9 sm:mb-10 lg:mb-11">
      {label?.trim() ? (
        <p className="landing-section-intro__label text-[0.8125rem] font-medium tracking-[0.02em] sm:text-[0.84375rem]">{label}</p>
      ) : null}
      <h2 className="landing-section-intro__title mt-1.5 text-[1.35rem] font-semibold leading-snug tracking-tight sm:mt-2 sm:text-[1.5rem]">{children}</h2>
      {subtitle ? (
        <p className="landing-section-intro__subtitle landing-prose-measure mx-auto mt-4 text-[0.9375rem] leading-[1.65] sm:mt-5 sm:text-base">{subtitle}</p>
      ) : null}
      <div className="landing-section-intro__rule" aria-hidden />
    </div>
  );
}

function WellnessPhoto({
  objectPositionClass,
  alt,
  priority,
  variant = "hero",
}: {
  objectPositionClass: string;
  alt: string;
  priority?: boolean;
  variant?: "hero" | "portrait";
}) {
  const img =
    variant === "hero"
      ? `object-cover ${objectPositionClass} brightness-[1.02] contrast-[0.96] saturate-[1.05]`
      : `object-cover ${objectPositionClass} scale-[1.02] brightness-[1.03] contrast-[0.96] saturate-[1.04]`;
  return (
    <>
      <Image src="/photos/hero.png" alt={alt} fill priority={priority} sizes="(min-width: 1024px) 560px, 50vw" className={img} />
      {variant === "hero" ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#fff9f4]/28 via-transparent to-[#e8ebe4]/18"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f5efe6]/42 via-transparent to-[#fffcf9]/15" />
        </>
      ) : (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f2ebe3]/35 via-transparent to-white/12" />
          <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35" />
        </>
      )}
    </>
  );
}

function LandingPageContent() {
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get("lang"));
  const c = getLandingCopy(lang);

  return (
    <main className="landing-page min-h-screen w-full px-3 pb-3 pt-0 antialiased sm:px-5 sm:pb-5">
      <div className="landing-glass-shell mx-auto w-full max-w-[1440px]">
        {/* Hero */}
        <section className={`${sectionPad} scroll-mt-24 p-0`}>
          <div className="landing-hero-frame">
            <div className="landing-hero-content w-full px-2 sm:px-4 md:pl-6 md:pr-4 lg:pl-8">
              <div className="mx-auto w-full max-w-[31.25rem] md:mx-0">
                <div className="landing-hero-copy flex flex-col gap-3.5 sm:gap-4">
                  <p className="landing-hero-line text-center text-[0.75rem] font-medium leading-snug tracking-wide sm:text-left sm:text-[0.78125rem]">
                    <span className="landing-hero-badge inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1">
                      <Leaf className="h-3 w-3 shrink-0" strokeWidth={1.6} aria-hidden />
                      <span className="text-balance">{c.hero.localBadge}</span>
                    </span>
                  </p>
                  <h1 className="landing-hero-line whitespace-pre-line text-center text-[1.35rem] font-semibold leading-[1.12] tracking-[-0.022em] sm:text-left sm:text-[1.55rem] lg:text-[1.7rem]">
                    {c.hero.title}
                  </h1>
                  <p className="landing-hero-line landing-hero-muted text-balance text-center text-[0.875rem] leading-[1.62] sm:text-left sm:text-[0.9375rem]">
                    {c.hero.subtitle}
                  </p>
                  <div className="landing-hero-line landing-hero-divider h-px w-full" aria-hidden />
                  <div className="landing-hero-line flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <Link
                      href={landingHref(lang, "kontakt")}
                      className="landing-btn-primary inline-flex min-h-[40px] items-center justify-center rounded-full px-6 py-2 text-[0.875rem] font-semibold text-white"
                    >
                      {c.hero.ctaPrimary}
                    </Link>
                    <Link
                      href={landingHref(lang, "pomoc")}
                      className="landing-hero-ghost landing-btn-ghost inline-flex min-h-[40px] items-center justify-center rounded-full border px-6 py-2 text-[0.875rem] font-medium"
                    >
                      {c.hero.ctaSecondary}
                    </Link>
                  </div>
                  <div className="landing-hero-line">
                    <ul className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-3 sm:items-stretch sm:gap-2" role="list">
                      {c.hero.serviceTiles.map((tile) => (
                        <li
                          key={tile.title}
                          className="landing-hero-tile flex h-full min-h-0 min-w-0 flex-col rounded-[14px] p-2.5 sm:p-3"
                        >
                          <span className="landing-hero-tile-title text-[0.75rem] font-semibold leading-tight tracking-tight sm:text-[0.78125rem]">
                            {tile.title}
                          </span>
                          <span className="landing-hero-muted mt-1.5 flex-1 text-[0.6875rem] leading-snug sm:mt-2 sm:text-[0.71875rem]">{tile.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="landing-hero-photo landing-hero-photo-hidden" aria-hidden>
              <div className="landing-hero-photo-inner relative h-full w-full">
                <WellnessPhoto
                  objectPositionClass="object-top sm:object-[center_14%] md:object-[center_18%] lg:object-[center_22%]"
                  alt={c.altHero}
                  priority
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Dla kogo */}
        <section className="landing-reveal landing-section-decor landing-section-for-who py-12 md:py-[3.75rem]">
          <Section as="div">
            <SectionHeading label={c.forWho.sectionLabel} subtitle={c.forWho.sectionSubtitle}>
              {c.forWho.sectionTitle}
            </SectionHeading>
            <div className="mx-auto grid max-w-[1120px] auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
              {c.forWho.cards.map((item, i) => (
                <article
                  key={item.title}
                  className="landing-for-who-card group flex h-full min-h-0 flex-col items-center rounded-[22px] px-5 pb-5 pt-5 text-center sm:px-6 sm:pb-6 sm:pt-6 landing-card-soft-lift"
                >
                  <div className="mb-3.5 flex shrink-0 justify-center sm:mb-4">
                    <div className="landing-for-who-icon flex h-[4rem] w-[4rem] shrink-0 items-center justify-center rounded-[18px] transition-[background-color,box-shadow] duration-300 ease-out sm:h-[4.25rem] sm:w-[4.25rem] md:group-hover:bg-[rgba(255,255,255,0.2)]">
                      <ForWhoCardIcon index={i} />
                    </div>
                  </div>
                  <h3 className="max-w-[16.5rem] text-[0.9375rem] font-semibold leading-snug tracking-tight sm:text-[1rem]">
                    {item.title}
                  </h3>
                  <p className="landing-for-who-desc mt-2.5 min-h-0 max-w-[17.5rem] flex-1 text-[0.8125rem] leading-[1.68] sm:mt-3 sm:text-[0.875rem] sm:leading-[1.7]">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </Section>
        </section>

        {/* Jak mogę pomóc? */}
        <section
          id="pomoc"
          className="landing-reveal landing-section-decor landing-section-surface scroll-mt-24 border-t py-12 md:py-[3.75rem]"
        >
          <span id="oferta" className="sr-only" aria-hidden></span>
          <Section as="div">
            <SectionHeading label={c.help.sectionLabel}>{c.help.sectionTitle}</SectionHeading>
            <div className="mx-auto max-w-[1040px] space-y-5 lg:space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.help.services.slice(0, 3).map((svc, i) => {
                  const Ico = helpIcons[i];
                  return (
                    <article
                      key={svc.title}
                      className="landing-help-card group flex min-h-[10.5rem] flex-col rounded-[26px] border px-6 pb-6 pt-6 transition-[box-shadow,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[11rem] sm:px-7 sm:pb-7 sm:pt-7 md:hover:-translate-y-px"
                    >
                      <div className="landing-help-icon flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300">
                        <Ico className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.45} />
                      </div>
                      <h3 className="mt-4 text-base font-semibold tracking-tight">{svc.title}</h3>
                      <p className="mt-2 text-[0.84375rem] leading-relaxed">{svc.desc}</p>
                    </article>
                  );
                })}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {c.help.services.slice(3, 6).map((svc, i) => {
                  const Ico = helpIcons[i + 3];
                  return (
                    <article
                      key={svc.title}
                      className="landing-help-card-sm group flex flex-col gap-3 rounded-[20px] border px-4 py-4 sm:flex-row sm:items-start sm:gap-4 sm:px-5 sm:py-5"
                    >
                      <div className="landing-help-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:mt-0.5">
                        <Ico className="h-[1rem] w-[1rem]" strokeWidth={1.4} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[0.9375rem] font-semibold tracking-tight">{svc.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed sm:text-[0.8125rem]">{svc.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="mx-auto mt-10 max-w-lg lg:mt-12 lg:max-w-xl">
              <div className="landing-help-cta-panel rounded-[22px] border px-6 py-8 text-center sm:px-8 sm:py-9">
                <p className="text-[0.96875rem] leading-[1.65]">{c.help.closing}</p>
                <Link
                  href={landingHref(lang, "kontakt")}
                  className="landing-btn-primary mt-6 inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-full px-9 py-3 text-[0.9375rem] font-semibold text-white sm:w-auto"
                >
                  {c.help.cta}
                  <ArrowRight className="h-4 w-4 opacity-95" strokeWidth={2} aria-hidden />
                </Link>
              </div>
            </div>
          </Section>
        </section>

        {/* O Yulii */}
        <section
          className="landing-reveal landing-section-decor landing-section-surface border-t py-12 md:py-[4rem]"
        >
          <Section as="div">
            <div className="p-2 sm:p-4 md:p-6 lg:p-8">
              <div className="grid items-center gap-9 md:grid-cols-[minmax(280px,0.48fr)_1fr] md:gap-11 lg:grid-cols-[minmax(300px,0.46fr)_1fr] lg:gap-14">
                <div className="relative mx-auto w-full max-w-[320px] md:mx-0 md:max-w-none">
                  <div
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] border border-white/80 bg-[#e8dfd6] shadow-[0_16px_48px_-16px_rgba(72,58,48,0.18),inset_0_1px_0_rgba(255,255,255,0.55)]"
                  >
                    <div className="absolute inset-0">
                      <WellnessPhoto objectPositionClass="object-[center_12%] md:object-[center_14%]" alt={c.altPortrait} variant="portrait" />
                    </div>
                  </div>
                </div>
                <div className="landing-about-text-panel flex min-w-0 flex-col justify-center gap-5">
                  <p className="landing-about-eyebrow text-[0.8125rem] font-medium tracking-wide">{c.about.eyebrow}</p>
                  <h2 className="landing-about-title text-[1.4rem] font-semibold tracking-tight sm:text-[1.55rem]">{c.about.sectionTitle}</h2>
                  <div className="landing-about-body landing-prose-measure flex max-w-xl flex-col gap-3 text-[0.96875rem] leading-[1.75] sm:text-[1.05rem]">
                    {c.about.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {c.about.highlights.map((b) => (
                      <span
                        key={b}
                        className="landing-about-tag rounded-full px-4 py-2 text-[0.8125rem] font-medium"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Section>
        </section>

        {/* Start */}
        <section
          className="landing-reveal landing-section-decor landing-section-surface border-t py-12 md:py-[3.75rem]"
        >
          <Section as="div">
            <SectionHeading label={c.steps.sectionLabel}>{c.steps.sectionTitle}</SectionHeading>
            <div className="relative mx-auto max-w-[920px]">
              <div
                className="pointer-events-none absolute left-[10%] right-[10%] top-[2.35rem] hidden h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.18)] to-transparent sm:block"
                aria-hidden
              />
              <div className="relative grid gap-4 sm:grid-cols-3 sm:gap-5">
                {c.steps.items.map((s, i) => (
                  <article
                    key={s.title}
                    className="landing-step-card landing-card-tilt flex flex-col items-center rounded-[22px] px-4 pb-6 pt-7 text-center sm:px-5 sm:pb-7 sm:pt-8"
                  >
                    <span className="landing-step-number relative z-[1] inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[0.8125rem] font-semibold tabular-nums ring-2 ring-[rgba(255,255,255,0.14)]">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-[0.96875rem] font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-2 max-w-[14rem] text-[0.8125rem] leading-relaxed">{s.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </Section>
        </section>

        {/* Cennik */}
        <section
          id="pakiety"
          className="landing-reveal landing-section-decor landing-section-surface scroll-mt-24 border-t py-12 md:py-[3.75rem]"
        >
          <Section as="div">
            <SectionHeading label={c.packages.sectionLabel} subtitle={c.packages.subtitle}>
              {c.packages.sectionTitle}
            </SectionHeading>

            <div className="mx-auto max-w-[920px]">
              <h3 className="landing-package-name text-center text-[0.8125rem] font-semibold uppercase tracking-[0.14em]">
                {c.packages.personalTitle}
              </h3>

              <div className="landing-package-note mx-auto mt-4 flex max-w-md flex-col items-center rounded-[20px] border px-5 py-4 text-center sm:px-6 sm:py-5">
                <p className="landing-pricing-subtext text-[0.75rem] font-medium uppercase tracking-[0.1em] text-white/90">
                  {c.packages.singleSession.label}
                </p>
                <p className="landing-package-price mt-1 text-2xl font-semibold tracking-tight">
                  {c.packages.singleSession.price}
                </p>
                <p className="landing-pricing-subtext mt-2 max-w-xs text-[0.8125rem] leading-relaxed text-white/90">
                  {c.packages.singleSession.note}
                </p>
              </div>

              <div className="mt-8 text-center">
                <p className="landing-package-name text-[0.8125rem] font-semibold uppercase tracking-[0.14em]">
                  {c.packages.subscriptionsLabel}
                </p>
                <p className="landing-pricing-subtext mt-2 text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">
                  {c.packages.validityNote}
                </p>
              </div>
            </div>

            <PricingPackGrid packs={c.packages.packs} badge={c.packages.badge} featuredIndex={1} lang={lang} />

            <div className="mx-auto mt-14 max-w-[920px]">
              <h3 className="landing-package-name text-center text-[0.8125rem] font-semibold uppercase tracking-[0.14em]">
                {c.packages.pair.title}
              </h3>
              <p className="landing-pricing-subtext mx-auto mt-2 max-w-lg text-center text-[0.9375rem] leading-relaxed text-white/90 sm:text-base">
                {c.packages.pair.slogan}
              </p>

              <div className="landing-package-note mx-auto mt-5 flex max-w-md flex-col items-center rounded-[20px] border px-5 py-4 text-center sm:px-6 sm:py-5">
                <p className="landing-pricing-subtext text-[0.75rem] font-medium uppercase tracking-[0.1em] text-white/90">
                  {c.packages.pair.singleSession.label}
                </p>
                <p className="landing-package-price mt-1 text-2xl font-semibold tracking-tight">
                  {c.packages.pair.singleSession.price}
                </p>
                <p className="landing-pricing-subtext mt-2 max-w-xs text-[0.8125rem] leading-relaxed text-white/90">
                  {c.packages.pair.singleSession.note}
                </p>
              </div>

              <div className="mt-8 text-center">
                <p className="landing-package-name text-[0.8125rem] font-semibold uppercase tracking-[0.14em]">
                  {c.packages.pair.subscriptionsLabel}
                </p>
                <p className="landing-pricing-subtext mt-2 text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">
                  {c.packages.pair.validityNote}
                </p>
                <p className="landing-pricing-subtext mx-auto mt-3 max-w-xl text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">
                  {c.packages.pair.tagline}
                </p>
              </div>
            </div>

            <PricingPackGrid packs={c.packages.pair.packs} lang={lang} />

            <ul className="mx-auto mt-8 grid max-w-[920px] gap-3 sm:grid-cols-3 sm:gap-4">
              {c.packages.inclusions.map((line, i) => {
                const Ico = inclusionIcons[i];
                return (
                  <li
                    key={line}
                    className="landing-help-card-sm flex items-start gap-3 rounded-[20px] border px-4 py-4 sm:px-5 sm:py-5"
                  >
                    <span className="landing-help-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                      <Ico className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">{line}</span>
                  </li>
                );
              })}
            </ul>

            <div className="landing-package-note mx-auto mt-6 max-w-[920px] rounded-[20px] border px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex items-start gap-3.5">
                <span className="landing-help-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                  <Users className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[0.9375rem] font-semibold tracking-tight text-white">{c.packages.group.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">{c.packages.group.note}</p>
                </div>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-[920px]">
              <h3 className="landing-package-name text-center text-[0.8125rem] font-semibold uppercase tracking-[0.14em]">
                {c.packages.rules.title}
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
                {c.packages.rules.items.map((line, i) => {
                  const Ico = ruleIcons[i];
                  return (
                    <li
                      key={line}
                      className="landing-help-card-sm flex items-start gap-3 rounded-[20px] border px-4 py-4 sm:px-5 sm:py-5"
                    >
                      <span className="landing-help-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                        <Ico className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      </span>
                      <span className="text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">
                        <EmphasizedText text={line} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="landing-package-note mx-auto mt-6 max-w-2xl rounded-[20px] border px-5 py-4 text-center sm:px-6 sm:py-5">
              <p className="text-[0.8125rem] leading-relaxed text-white/90 sm:text-[0.84375rem]">{c.packages.priceNote}</p>
            </div>
          </Section>
        </section>

        {/* FAQ */}
        <section
          className="landing-reveal landing-section-decor landing-section-surface border-t py-12 md:py-[3.75rem]"
        >
          <Section as="div">
            <SectionHeading label={c.faq.sectionLabel}>{c.faq.sectionTitle}</SectionHeading>
            <div className="mx-auto max-w-[680px] space-y-2.5">
              {c.faq.items.map((item) => (
                <details
                  key={item.q}
                  className="landing-faq-details group rounded-[20px] border transition-shadow duration-300 hover:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.22)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[20px] px-4 py-4 text-left text-sm font-medium sm:px-5 sm:py-4 [&::-webkit-details-marker]:hidden">
                    <span className="pr-2 leading-snug">{item.q}</span>
                    <span className="landing-faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 group-open:rotate-180">
                      <ChevronDown className="h-4 w-4" strokeWidth={1.85} aria-hidden />
                    </span>
                  </summary>
                  <div className="landing-faq-panel">
                    <div className="landing-faq-panel-inner">
                      <p className="landing-faq-answer border-t px-4 pb-4 pt-3 text-[0.8125rem] leading-relaxed sm:px-5 sm:pb-5 sm:text-[0.84375rem]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </Section>
        </section>

        {/* Kontakt */}
        <section
          id="kontakt"
          className="landing-reveal landing-section-decor landing-section-surface scroll-mt-24 border-t py-12 md:py-16"
        >
          <Section as="div">
            <div className="landing-contact-intro mx-auto max-w-xl rounded-[22px] border px-6 py-8 text-center sm:px-9 sm:py-9">
              <h2 className="text-[1.55rem] font-semibold tracking-tight sm:text-[1.7rem]">{c.contact.sectionTitle}</h2>
              <p className="mx-auto mt-4 max-w-md text-[0.96875rem] leading-[1.72] sm:text-[1.05rem]">{c.contact.body}</p>
              {c.contact.reassurance.trim() ? (
                <p className="landing-contact-reassurance mx-auto mt-5 max-w-md border-t pt-5 text-[0.875rem] font-medium leading-relaxed">
                  {c.contact.reassurance}
                </p>
              ) : null}
            </div>
            <div className="landing-glass-form mx-auto mt-10 max-w-[1000px] rounded-[28px] border p-6 sm:p-8 md:mt-12 md:p-10">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="landing-form-column rounded-[22px] border p-6 sm:p-7">
                  <form className="flex flex-1 flex-col gap-4" onSubmit={(e) => e.preventDefault()} noValidate>
                    <div>
                      <label htmlFor="landing-name" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                        {c.contact.labelName}
                      </label>
                      <input
                        id="landing-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
                        placeholder={c.contact.placeholderName}
                      />
                    </div>
                    <div>
                      <label htmlFor="landing-email" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                        {c.contact.labelEmail}
                      </label>
                      <input
                        id="landing-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
                        placeholder={c.contact.placeholderEmail}
                      />
                    </div>
                    <div>
                      <label htmlFor="landing-msg" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                        {c.contact.labelMessage}
                      </label>
                      <textarea
                        id="landing-msg"
                        name="message"
                        rows={4}
                        className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
                        placeholder={c.contact.placeholderMessage}
                      />
                    </div>
                    <button
                      type="submit"
                      className="landing-btn-primary mt-2 w-full rounded-full py-4 text-[0.96875rem] font-semibold text-white"
                    >
                      {c.contact.submit}
                    </button>
                  </form>
                </div>
                <div className="landing-contact-column flex flex-col justify-center rounded-[22px] border p-6 sm:p-8">
                  <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">{c.contact.quickTitle}</h3>
                  <ul className="mt-5 space-y-5 text-[0.9375rem]">
                    <li className="flex gap-3.5">
                      <a
                        href="https://wa.me/35795989418"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="landing-contact-icon landing-whatsapp-icon mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                        aria-label="WhatsApp +357 95989418"
                        title="WhatsApp"
                      >
                        <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" />
                      </a>
                      <a href="tel:+35795989418" className="landing-contact-link self-center font-medium" title="+357 95989418">
                        +357 95989418
                      </a>
                    </li>
                    <li className="flex gap-3.5">
                      <span className="landing-contact-icon mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                        <Mail className="h-4 w-4" strokeWidth={1.65} aria-hidden />
                      </span>
                      <a
                        href="mailto:yuliia.cynka@gmail.com"
                        className="landing-contact-link self-center break-all font-medium"
                      >
                        yuliia.cynka@gmail.com
                      </a>
                    </li>
                    <li className="flex gap-3.5">
                      <span className="landing-contact-icon mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                        <MapPin className="h-4 w-4" strokeWidth={1.65} aria-hidden />
                      </span>
                      <span className="landing-contact-link self-center font-medium">{c.contact.location}</span>
                    </li>
                    <li className="flex gap-3.5 text-[0.8125rem] leading-relaxed sm:text-[0.875rem]">
                      <span className="landing-contact-icon mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                        <CalendarCheck className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                      </span>
                      <span className="landing-contact-link self-center">{c.contact.schedule}</span>
                    </li>
                    <li className="flex gap-3.5">
                      <span className="landing-contact-icon mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                        <Instagram className="h-4 w-4" strokeWidth={1.65} aria-hidden />
                      </span>
                      <a
                        href="https://www.instagram.com/yullfit_cy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="landing-contact-link self-center font-medium"
                      >
                        @yullfit_cy
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Section>
        </section>

        <footer className="landing-footer px-4 py-4 text-center text-[0.6875rem] font-medium leading-relaxed tracking-wide backdrop-blur-[10px] sm:py-5 sm:text-xs">
          {c.footer}
        </footer>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-3 pt-0 antialiased sm:px-5 sm:pb-5">
          <div className="landing-glass-shell mx-auto w-full max-w-[1440px] min-h-[50vh]" />
        </main>
      }
    >
      <LandingPageContent />
    </Suspense>
  );
}
