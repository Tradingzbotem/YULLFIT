// app/(site)/kontakt/page.tsx
'use client';


import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useState } from 'react';


export default function KontaktPage() {
  const [sent, setSent] = useState(false);


  return (
    <main>
      <Nav />
      <section className="section">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold">Kontakt</h1>
          <p className="mt-3 text-neutral-700">Współprace, media i konsultacje — napisz wiadomość.</p>


          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-8 space-y-4"
          >
            <div>
              <label className="block text-sm font-medium">E‑mail</label>
              <input type="email" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium">Temat</label>
              <input type="text" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium">Wiadomość</label>
              <textarea rows={6} required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" />
            </div>
            <button type="submit" className="inline-flex items-center rounded-xl bg-black text-white px-4 py-2 text-sm font-semibold hover:opacity-90">
              Wyślij
            </button>
          </form>


          {sent && (
            <div className="mt-4 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">
              Dzięki! Formularz jest na razie w trybie demo — tu podepniemy backend (np. form action / Resend / Email).
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

