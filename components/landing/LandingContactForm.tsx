'use client';

import { useState } from 'react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';

const STATUS: Record<LandingLang, { sending: string; success: string; error: string }> = {
  pl: {
    sending: 'Wysyłanie…',
    success: 'Dziękuję! Odezwę się tak szybko, jak to możliwe.',
    error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz na WhatsApp.',
  },
  en: {
    sending: 'Sending…',
    success: 'Thank you! I will get back to you as soon as I can.',
    error: 'Could not send the message. Please try again or write on WhatsApp.',
  },
  ru: {
    sending: 'Отправка…',
    success: 'Спасибо! Я отвечу как можно скорее.',
    error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите в WhatsApp.',
  },
};

export default function LandingContactForm({
  copy,
  lang,
}: {
  copy: LandingCopy['contact'];
  lang: LandingLang;
}) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const status = STATUS[lang] ?? STATUS.pl;

  return (
    <form
      className="flex flex-1 flex-col gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setError(null);
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = String(data.get('name') ?? '').trim();
        const email = String(data.get('email') ?? '').trim();
        const message = String(data.get('message') ?? '').trim();
        setLoading(true);
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message }),
          });
          if (!res.ok) throw new Error('Request failed');
          setSent(true);
          form.reset();
        } catch {
          setError(status.error);
        } finally {
          setLoading(false);
        }
      }}
    >
      <div>
        <label htmlFor="landing-name" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.labelName}
        </label>
        <input
          id="landing-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
          placeholder={copy.placeholderName}
        />
      </div>
      <div>
        <label htmlFor="landing-email" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.labelEmail}
        </label>
        <input
          id="landing-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
          placeholder={copy.placeholderEmail}
        />
      </div>
      <div>
        <label htmlFor="landing-msg" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.labelMessage}
        </label>
        <textarea
          id="landing-msg"
          name="message"
          rows={4}
          required
          minLength={10}
          className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
          placeholder={copy.placeholderMessage}
        />
      </div>
      {sent ? <p className="landing-form-status landing-form-status--ok text-[0.875rem] font-medium">{status.success}</p> : null}
      {error ? <p className="landing-form-status landing-form-status--error text-[0.875rem] font-medium">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="landing-btn-primary mt-2 w-full rounded-full py-4 text-[0.96875rem] font-semibold disabled:cursor-wait disabled:opacity-70"
      >
        {loading ? status.sending : copy.submit}
      </button>
    </form>
  );
}
