"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import OrderForm from "@/components/OrderForm";
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function ProgramSwiadomeOdzywianiePage() {
  const features = [
    "3‑tygodniowa dieta dopasowana do celu (redukcja / recomposition)",
    "Przepisy na słodkości i zamienniki bez wyrzutów sumienia",
    "Konsultacja dietowa i wsparcie wdrożenia zasad",
    "Gotowe listy zakupów i plan posiłków na każdy tydzień",
  ];

  return (
    <main>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-96 h-96 bg-[#7e3ff2] blur-3xl opacity-20 rounded-full" />
          <div className="absolute -bottom-28 -right-24 w-[28rem] h-[28rem] bg-[#a855f7] blur-3xl opacity-20 rounded-full" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <header className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">Świadome odżywianie</h1>
            <p className="mt-4 text-lg text-white/80">Smacznie i prosto, bez skrajności. Zasady, które zostają na lata.</p>
          </header>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Co otrzymujesz</h3>
              <ul className="mt-3 space-y-2 text-white/80">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 text-3xl font-extrabold">€39</div>
              <Link
                href="/program/swiadome-odzywianie#zamow"
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 font-semibold shadow-lg hover:bg-violet-500"
              >
                Zamów
              </Link>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30 p-6">
              <h3 className="text-lg font-semibold">Jak to działa?</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-white/80">
                <li>Krótki wywiad o celach, preferencjach i budżecie – dopasowujemy plan.</li>
                <li>Dostajesz dietę na 3 tygodnie z przepisami, listami zakupów i zamiennikami.</li>
                <li>Konsultacja dietowa: omawiamy wdrożenie, godziny posiłków i pułapki.</li>
                <li>Co tydzień checklista postępu i proste korekty, aby trzymać kurs.</li>
              </ol>
            </div>
          </div>

          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Plan na 3 tygodnie</h3>
              <p className="mt-3 text-white/80">Każdy tydzień ma jasny plan posiłków z kalorycznością i makro, a także wskazówki wymiany składników. Dla osób zabieganych przygotowane są wersje 10–15 minut oraz batch‑cooking na 2–3 dni.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Słodkości i zamienniki</h3>
              <p className="mt-3 text-white/80">Otrzymujesz przepisy na słodkie przekąski (fit desery, czekoladowe opcje, proteinowe naleśniki) wraz z makro. Uczysz się jak włączać je mądrze, aby nie wybijać się z deficytu.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Konsultacja i wsparcie</h3>
              <p className="mt-3 text-white/80">Jednorazowa konsultacja dietowa (30–45 min) online: odpowiadam na pytania, ustawiamy pory posiłków, rozwiązujemy problemy dnia codziennego – jedzenie na mieście, wyjazdy, słabsze dni.</p>
            </div>
          </section>

          <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30 p-6">
            <h3 className="text-lg font-semibold">Efekty, których możesz się spodziewać</h3>
            <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-white/80">
              <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Lepsza kontrola apetytu i stabilna energia w ciągu dnia.</li>
              <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Spadek masy ciała lub poprawa składu ciała bez skrajności.</li>
              <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Nawyki, które zostają – prosty system planowania i listy zakupów.</li>
              <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Więcej luzu – słodkości w kontrolowany sposób, bez poczucia winy.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h3 className="text-lg font-semibold">FAQ</h3>
            <div className="mt-3 space-y-4 text-white/80">
              <div>
                <p className="font-semibold text-white">Czy plan obejmuje wege/bez laktozy/gluten‑free?</p>
                <p>Tak, dostajesz zamienniki i listy produktów, aby dostosować jadłospis do Twoich potrzeb zdrowotnych i preferencji.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Co po 3 tygodniach?</p>
                <p>Masz gotowy schemat pracy na kolejne tygodnie. Możesz przedłużyć wsparcie albo korzystać samodzielnie z zasad i przepisów.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Czy są wymyślne składniki?</p>
                <p>Nie. Stawiamy na proste produkty dostępne w każdym markecie i szybkie przygotowanie.</p>
              </div>
            </div>
          </section>

          <div id="zamow" className="mt-10 text-sm text-white/60">
            Masz alergie lub specyficzne preferencje? {" "}
            <Link className="underline" href="/kontakt">Daj znać</Link>, dopasujemy plan.
          </div>

          <div className="mt-8">
            <OrderForm program="swiadome-odzywianie" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


