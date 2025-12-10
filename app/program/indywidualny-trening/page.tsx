"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import OrderForm from "@/components/OrderForm";
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function ProgramIndywidualnyTreningPage() {
  const features = [
    "3‑tygodniowy blok treningowy skrojony pod Twój cel i sprzęt",
    "Codzienny kontakt 1:1 – szybkie odpowiedzi i korekty na bieżąco",
    "Rozpisana dieta z makro i przykładami posiłków",
    "Tygodniowa kontrola postępów i aktualizacja planu",
    "Wsparcie merytoryczne: technika, regeneracja, nawyki",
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
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">Indywidualny trening</h1>
            <p className="mt-4 text-lg text-white/80">Plan dopasowany do Ciebie. Bez skrajności, z realnym wsparciem 1:1.</p>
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
              <div className="mt-6 text-3xl font-extrabold">€49</div>
              <Link
                href="/program/indywidualny-trening#zamow"
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 font-semibold shadow-lg hover:bg-violet-500"
              >
                Zamów
              </Link>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30 p-6">
              <h3 className="text-lg font-semibold">Jak to działa?</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-white/80">
                <li>Wypełniasz krótki formularz i opisujesz swój cel, sprzęt oraz możliwości czasowe.</li>
                <li>W 24–48 h otrzymujesz plan treningów i dietę startową wraz z instrukcją.</li>
                <li>Codziennie masz kontakt 1:1 – odpowiadam, koryguję, motywuję.</li>
                <li>Co tydzień robimy przegląd wyników i wprowadzamy korekty planu.</li>
                <li>Po 3 tygodniach podsumowujemy efekty i ustalamy dalsze kroki.</li>
              </ol>
            </div>
          </div>

          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Plan treningowy</h3>
              <p className="mt-3 text-white/80">Otrzymujesz kompletny plan na 3 tygodnie dopasowany do dostępnego sprzętu (siłownia/dom), czasu i preferencji. W planie są rozgrzewki, główne ćwiczenia z zakresem powtórzeń i RPE, akcesoria oraz wskazówki techniczne. Jeśli nagrasz serię – dostajesz analizę techniki i korektę.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Dieta i regeneracja</h3>
              <p className="mt-3 text-white/80">Rozpisana dieta z makroskładnikami, przykładami posiłków i zamiennikami. Dla zabieganych – szybkie opcje i batch‑cooking. Ustalamy proste zasady nawyków (sen, stres, nawodnienie) oraz tygodniowe cele mikro, aby utrzymać progres bez skrajności.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold">Kontakt i kontrola</h3>
              <p className="mt-3 text-white/80">Codzienny kontakt na czacie przez 7 dni w tygodniu. Wysyłasz pytania, zdjęcia posiłków lub film z ćwiczeń – odpowiadam tego samego dnia. Co tydzień raport z masą ciała, obwodami i samopoczuciem oraz aktualizacja planu.</p>
            </div>
          </section>

          <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30 p-6">
            <h3 className="text-lg font-semibold">Dla kogo?</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-white/80">
              <ul className="space-y-2">
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Chcesz ruszyć z miejsca i mieć jasny plan działania.</li>
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Masz ograniczony czas lub trenujesz w domu i potrzebujesz dopasowania.</li>
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Zależy Ci na wsparciu i szybkim feedbacku, aby nie tracić tygodni.</li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Chcesz poprawić technikę, zbudować siłę lub zredukować tkankę tłuszczową.</li>
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Potrzebujesz jasnych zasad żywienia bez skrajności i zakazów.</li>
                <li className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 text-violet-300" />Lubisz konkret: zadania na tydzień i mierzalne cele.</li>
              </ul>
            </div>
          </section>

          <section className="mt-10">
            <h3 className="text-lg font-semibold">FAQ</h3>
            <div className="mt-3 space-y-4 text-white/80">
              <div>
                <p className="font-semibold text-white">Czy 3 tygodnie wystarczą?</p>
                <p>To intensywny blok startowy, który daje widoczne efekty i porządkuje proces. Po tym okresie możesz kontynuować samodzielnie lub przedłużyć współpracę.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Jak wygląda codzienny kontakt?</p>
                <p>Komunikujemy się przez czat. Odpowiadam w godzinach 9–20, zwykle w ciągu kilku godzin. W awaryjnych sytuacjach – tego samego dnia.</p>
              </div>
              <div>
                <p className="font-semibold text-white">Czy dieta uwzględnia preferencje?</p>
                <p>Tak. Ustalamy preferencje smakowe, alergie i budżet. Dostajesz zamienniki i elastyczne opcje.</p>
              </div>
            </div>
          </section>

          <div id="zamow" className="mt-10 text-sm text-white/60">
            Masz kontuzje lub ograniczenia? {" "}
            <Link className="underline" href="/kontakt">Daj znać</Link>, dopasujemy plan.
          </div>

          <div className="mt-8">
            <OrderForm program="indywidualny-trening" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


