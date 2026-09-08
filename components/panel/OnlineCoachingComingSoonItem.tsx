'use client';

import { ChevronRight, Sparkles, type LucideIcon } from 'lucide-react';

function announceComingSoon(message: string) {
  window.dispatchEvent(new CustomEvent('toast', { detail: { message } }));
}

export function OnlineCoachingSoonBadge({ children }: { children: string }) {
  return <span className="landing-coming-soon-badge">{children}</span>;
}

export function OnlineCoachingSoonNavButton({
  label,
  badge,
  message,
}: {
  label: string;
  badge: string;
  message: string;
}) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={message}
      onClick={() => announceComingSoon(message)}
      className="is-coming-soon"
    >
      {label}
      <OnlineCoachingSoonBadge>{badge}</OnlineCoachingSoonBadge>
    </button>
  );
}

export function OnlineCoachingSoonTile({
  title,
  desc,
  badge,
  message,
}: {
  title: string;
  desc: string;
  badge: string;
  message: string;
}) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={message}
      onClick={() => announceComingSoon(message)}
      className="landing-help-card is-coming-soon panel-home-tile flex w-full items-center gap-4 rounded-[24px] border p-5 text-left sm:p-6"
    >
      <span className="landing-help-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
        <Sparkles className="h-5 w-5" strokeWidth={1.7} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[1.02rem] font-semibold text-white">{title}</span>
          <OnlineCoachingSoonBadge>{badge}</OnlineCoachingSoonBadge>
        </span>
        <span className="mt-1 block text-[0.875rem] leading-relaxed text-white/75">{desc}</span>
      </span>
      <ChevronRight className="hidden h-5 w-5 shrink-0 text-white/30 sm:block" strokeWidth={1.6} aria-hidden />
    </button>
  );
}

export function OnlineCoachingSoonMoreButton({
  label,
  badge,
  message,
  Icon,
}: {
  label: string;
  badge: string;
  message: string;
  Icon: LucideIcon;
}) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={message}
      onClick={() => announceComingSoon(message)}
      className="flex min-h-12 cursor-not-allowed items-center gap-3 rounded-[16px] border border-white/14 bg-white/6 px-4 text-left text-[0.9375rem] font-semibold text-white/70"
    >
      <Icon className="h-5 w-5 shrink-0 opacity-70" strokeWidth={1.7} aria-hidden />
      <span className="flex min-w-0 flex-wrap items-center gap-2">
        {label}
        <OnlineCoachingSoonBadge>{badge}</OnlineCoachingSoonBadge>
      </span>
    </button>
  );
}
