"use client";
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';

export function openTrialModal(): void {
  try {
    window.dispatchEvent(new CustomEvent('open-trial-modal'));
  } catch { }
}

export default function TrialModal() {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-trial-modal', handler);
    return () => window.removeEventListener('open-trial-modal', handler);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-neutral-200">
        <h2 className="text-xl font-extrabold tracking-tight">{t('trialModal.title')}</h2>
        <p className="mt-2 text-sm text-neutral-700">{t('trialModal.desc')}</p>
        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            alert(t('trialModal.alert'));
          }}
        >
          <div>
            <label className="block text-sm font-medium">{t('trialModal.fields.email')}</label>
            <input type="email" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:border-neutral-400" />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('trialModal.fields.name')}</label>
            <input type="text" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:border-neutral-400" />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="submit" className="btn btn-primary">{t('trialModal.actions.submit')}</button>
            <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>{t('trialModal.actions.cancel')}</button>
          </div>
        </form>
      </div>
    </div>
  );
}


