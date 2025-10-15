// app/page.tsx
import Nav from '@/components/Nav';
import HeroBand from '@/components/HeroBand';
import Footer from '@/components/Footer';


export default function HomePage() {
  return (
    <main>
      <Nav />
      <HeroBand />


      {/* Sekcja: 3 kafle funkcjonalne */}
      <section className="section-alt">
        <div className="mx-auto max-w-6xl px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <a className="group rounded-3xl border border-neutral-200 p-6 hover:shadow-md transition" href="/(site)/treningi-dieta">
            <h3 className="text-lg font-semibold">Treningi i dieta</h3>
            <p className="mt-2 text-sm text-neutral-600">Indywidualne plany, makra, rozpiski i progres.</p>
            <div className="mt-4 text-sm font-medium group-hover:underline">Zobacz więcej →</div>
          </a>
          <a className="group rounded-3xl border border-neutral-200 p-6 hover:shadow-md transition" href="/(site)/o-mnie">
            <h3 className="text-lg font-semibold">O mnie</h3>
            <p className="mt-2 text-sm text-neutral-600">Kim jestem i jak pracuję — filozofia YULLFIT.</p>
            <div className="mt-4 text-sm font-medium group-hover:underline">Czytaj →</div>
          </a>
          <a className="group rounded-3xl border border-neutral-200 p-6 hover:shadow-md transition" href="/(site)/kontakt">
            <h3 className="text-lg font-semibold">Kontakt & współprace</h3>
            <p className="mt-2 text-sm text-neutral-600">Zapytania komercyjne, konsultacje, media.</p>
            <div className="mt-4 text-sm font-medium group-hover:underline">Napisz →</div>
          </a>
        </div>
      </section>


      {/* Sekcja: CTA e‑book/konsultacje (placeholder) */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">E‑booki i konsultacje online</h2>
            <p className="mt-3 text-neutral-700">
              Startujemy wkrótce: kompendia dietetyczne i programy treningowe, wsparte konsultacjami 1:1.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="/(site)/kontakt" className="inline-flex items-center rounded-xl bg-black text-white px-4 py-2 text-sm font-semibold hover:opacity-90">
                Zgłoś się na listę
              </a>
              <a href="/(site)/o-mnie" className="inline-flex items-center rounded-xl border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50">
                Poznaj podejście
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-neutral-200 aspect-[4/3] bg-[url('/hero.jpg')] bg-cover bg-center" />
        </div>
      </section>


      <Footer />
    </main>
  );
}
