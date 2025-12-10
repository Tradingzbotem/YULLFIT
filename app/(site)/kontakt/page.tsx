// app/(site)/kontakt/page.tsx
'use client';


import Footer from '@/components/Footer';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';


export default function KontaktPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useI18n();


  return (
    <main>
      <section className="section">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">{t('contact.title')}</h1>
          <p className="mt-3 text-white/80">{t('contact.subtitle')}</p>
          <p className="mt-1 text-sm text-white/60">{t('contact.responseTime')}</p>


          <form
            id="napisz"
            onSubmit={async (e) => {
              e.preventDefault();
              setError(null);
              const form = e.currentTarget as HTMLFormElement;
              const fd = new FormData(form);
              const name = String(fd.get('name') ?? '');
              const phone = String(fd.get('phone') ?? '');
              const message = String(fd.get('message') ?? '');
              setLoading(true);
              try {
                const res = await fetch('/api/contact', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ name, phone, message }),
                });
                if (!res.ok) throw new Error('Request failed');
                setSent(true);
                form.reset();
              } catch {
                setError(t('contact.error'));
              } finally {
                setLoading(false);
              }
            }}
            className="mt-8 space-y-4 scroll-mt-24"
          >
            <div>
              <label className="block text-sm font-medium text-white/90">{t('contact.form.name')}</label>
              <input
                name="name"
                type="text"
                required
                className="mt-1 w-full rounded-xl border border-white/30 bg-white/5 px-3 py-2 text-white placeholder:text-white/60 focus:border-white/60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/90">{t('contact.form.phone')}</label>
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                pattern="[0-9+()\-\s]{6,}"
                required
                className="mt-1 w-full rounded-xl border border-white/30 bg-white/5 px-3 py-2 text-white placeholder:text-white/60 focus:border-white/60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/90">{t('contact.form.message')}</label>
              <textarea
                name="message"
                rows={6}
                required
                className="mt-1 w-full rounded-xl border border-white/30 bg-white/5 px-3 py-2 text-white placeholder:text-white/60 focus:border-white/60"
              />
            </div>
            <button type="submit" className="btn btn-primary hover:shadow" disabled={loading} aria-busy={loading}>
              {t('contact.form.submit')}
            </button>
          </form>


          {error && (
            <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
              {error}
            </div>
          )}
          {sent && (
            <div className="mt-4 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">
              {t('contact.sent')}
            </div>
          )}

          {/* Alternative contact methods */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <a href="mailto:kontakt@yullfit.pl" className="hover-lift rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
              <p className="text-sm text-white/60">{t('contact.channels.email')}</p>
              <p className="mt-1 font-semibold">kontakt@yullfit.pl</p>
            </a>
            <a href="https://instagram.com/yullfit" target="_blank" rel="noopener noreferrer" className="hover-lift rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
              <p className="text-sm text-white/60">{t('contact.channels.instagram')}</p>
              <p className="mt-1 font-semibold">@yullfit</p>
            </a>
            <a href="https://t.me/yullfit" target="_blank" rel="noopener noreferrer" className="hover-lift rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
              <p className="text-sm text-white/60">{t('contact.channels.telegram')}</p>
              <p className="mt-1 font-semibold">t.me/yullfit</p>
            </a>
          </div>

          <p className="mt-6 text-xs text-white/50">{t('contact.disclaimer')}</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

