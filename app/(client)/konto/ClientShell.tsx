"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useProfileStore } from '@/lib/yullfit/store';

const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
const WavesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M2 12c3 2 5 2 8 0s5-2 8 0 5 2 8 0" />
  </svg>
);
const DumbbellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M6.5 6.5l11 11" />
    <path d="M4 10l2.5-2.5M19.5 16.5L22 14" />
    <path d="M10 4l-2.5 2.5M16.5 19.5L14 22" />
  </svg>
);
const LeafIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M21 3c-6 1-10 5-12 9-1 3 0 6 3 7 4 1 8-2 9-6 1-3 0-7 0-10z" />
    <path d="M9 15c1-2 3-4 6-6" />
  </svg>
);
const DropletsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 2s5 5 5 9a5 5 0 11-10 0c0-4 5-9 5-9z" />
  </svg>
);
const RulerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="3" y="7" width="18" height="10" rx="2" />
    <path d="M7 7v4M11 7v2M15 7v4M19 7v2" />
  </svg>
);
const TargetIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <path d="M22 12h-2M12 2v2M2 12h2M12 22v-2" />
  </svg>
);
const MessageIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4v8z" />
  </svg>
);

function useTabs() {
  const { t } = useI18n();
  return [
    { href: '/konto', label: t('ui_dashboard'), icon: <CalendarIcon className="size-4" /> },
    { href: '/konto/dziennik', label: t('ui_journal'), icon: <WavesIcon className="size-4" /> },
    { href: '/konto/trening', label: t('ui_training'), icon: <DumbbellIcon className="size-4" /> },
    { href: '/konto/odzywianie', label: t('ui_nutrition'), icon: <LeafIcon className="size-4" /> },
    { href: '/konto/woda', label: t('ui_hydration'), icon: <DropletsIcon className="size-4" /> },
    { href: '/konto/sen', label: t('ui_sleep_stress'), icon: <WavesIcon className="size-4" /> },
    { href: '/konto/pomiary', label: t('ui_measures_photos'), icon: <RulerIcon className="size-4" /> },
    { href: '/konto/cele', label: t('ui_goals_plan'), icon: <TargetIcon className="size-4" /> },
    { href: '/konto/trener', label: t('ui_coach'), icon: <MessageIcon className="size-4" /> },
  ] as const;
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const tabs = useTabs();
  const setProfile = useProfileStore((s) => s.setProfile);
  const setSessionEmail = useProfileStore((s) => s.setSessionEmail);
  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const me = await fetch('/api/auth/me').then((r) => r.json()).catch(() => ({}));
        if (alive && me?.email) setSessionEmail(me.email);
      } catch { }
      try {
        const data = await fetch('/api/profile').then((r) => r.json()).catch(() => ({}));
        if (alive && data?.profile) setProfile(data.profile);
      } catch { }
    })();
    return () => { alive = false; };
  }, [setProfile, setSessionEmail]);
  return (
    <div className="min-h-[calc(100dvh-4rem)] relative">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <nav className="mb-6 flex w-full items-center justify-between overflow-auto rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-md">
          <div className="flex">
            {tabs.map((tab) => {
              const active = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`group mr-1 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 transition-colors last:mr-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60 ${active ? 'bg-white/10' : 'hover:bg-white/10'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className="text-white/70">{tab.icon}</span>
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
          <button
            onClick={async () => {
              await fetch('/api/auth/logout', { method: 'POST' });
              try { localStorage.removeItem('yullfit:profile:v1'); } catch { }
              router.push('/');
            }}
            className="ml-2 rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15 transition-colors"
          >
            Wyloguj
          </button>
        </nav>
        {children}
      </div>
    </div>
  );
}



