'use client';

import Link from 'next/link';
import { useId, useRef } from 'react';
import { Bell, X } from 'lucide-react';
import PanelDropdown from '@/components/panel/PanelDropdown';
import type { LandingCopy } from '@/lib/landing-copy';
import { formatDisplayTime, formatUpcomingWhen, upcomingRelativeDay } from '@/lib/calendar';
import { landingDateLocale, withLandingLang, type LandingLang } from '@/lib/landing-locale';
import type { PanelNotification } from '@/lib/konto/panel-notification-types';

function slotWhen(
  date: string,
  time: string,
  copy: LandingCopy['panel'],
  lang: LandingLang,
): string {
  const clock = formatDisplayTime(time);
  const relative = upcomingRelativeDay(date);
  const day =
    relative === 'today'
      ? copy.availableSlotsWhenToday
      : relative === 'tomorrow'
        ? copy.availableSlotsWhenTomorrow
        : formatUpcomingWhen(date, landingDateLocale(lang));
  const label = day.charAt(0).toUpperCase() + day.slice(1);
  return `${label} o ${clock}`;
}

function notificationCopy(
  item: PanelNotification,
  copy: LandingCopy['panel'],
  lang: LandingLang,
): { title: string; body: string } {
  if (item.type === 'coach_message') {
    return {
      title: copy.chrome.coachMessageTitle,
      body: item.preview?.trim() || copy.newCoachMessage,
    };
  }
  if (item.type === 'available_slot') {
    return {
      title: copy.chrome.freeSlotTitle,
      body: item.date && item.time ? slotWhen(item.date, item.time, copy, lang) : copy.availableSlotsLabel,
    };
  }
  return {
    title: copy.chrome.bookingChangeTitle,
    body:
      item.date && item.time
        ? copy.chrome.bookingChangeBody.replace('{when}', slotWhen(item.date, item.time, copy, lang))
        : copy.chrome.bookingChangeBody.replace('{when}', '').replace(/\s+/g, ' ').trim(),
  };
}

export default function PanelNotificationsMenu({
  open,
  onOpen,
  onClose,
  onDismiss,
  items,
  lang,
  copy,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onDismiss: (id: string) => void;
  items: PanelNotification[];
  lang: LandingLang;
  copy: LandingCopy['panel'];
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const menuId = useId();
  const count = items.length;
  const countLabel = count > 9 ? '9+' : String(count);

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        className="panel-chrome-icon"
        aria-label={
          count > 0 ? `${copy.chrome.notificationsAria}, ${count}` : copy.chrome.notificationsAria
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? onClose() : onOpen())}
      >
        <Bell className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.8} aria-hidden />
        {count > 0 ? (
          <span className="panel-chrome-badge" aria-hidden>
            {countLabel}
          </span>
        ) : null}
      </button>
      <PanelDropdown
        open={open}
        onClose={onClose}
        triggerRef={triggerRef}
        width={340}
        id={menuId}
        labelledBy={titleId}
        role="dialog"
      >
        <div className="px-4 pb-2 pt-3.5">
          <p id={titleId} className="text-[0.8125rem] font-semibold tracking-tight text-[#2f312f]">
            {copy.chrome.notifications}
          </p>
        </div>
        {count === 0 ? (
          <p className="px-4 pb-3 text-[0.8125rem] leading-relaxed text-[#5b5e5a]">{copy.chrome.notificationsEmpty}</p>
        ) : (
          <ul className="flex max-h-[min(22rem,70vh)] flex-col overflow-y-auto px-2 pb-1">
            {items.map((item) => {
              const text = notificationCopy(item, copy, lang);
              return (
                <li key={item.id} className="flex items-start gap-0.5">
                  <Link
                    href={withLandingLang(item.href, lang)}
                    onClick={onClose}
                    className="panel-chrome-notice min-w-0 flex-1"
                  >
                    <span className="block text-[0.8125rem] font-semibold text-[#2f312f]">{text.title}</span>
                    <span className="mt-0.5 block truncate text-[0.75rem] leading-relaxed text-[#5b5e5a]">
                      {text.body}
                    </span>
                  </Link>
                  <button
                    type="button"
                    className="panel-chrome-notice-dismiss"
                    aria-label={copy.chrome.dismissNotification}
                    onClick={() => onDismiss(item.id)}
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <div className="border-t border-[rgba(55,58,54,0.1)] px-2 py-2">
          <Link href={withLandingLang('/konto', lang)} onClick={onClose} className="panel-chrome-footer-link">
            {copy.chrome.seeAll}
          </Link>
        </div>
      </PanelDropdown>
    </div>
  );
}
