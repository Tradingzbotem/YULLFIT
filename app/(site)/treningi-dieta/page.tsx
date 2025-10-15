// app/(site)/treningi-dieta/page.tsx
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';


export default function TreningiDietaPage() {
  return (
    <main>
      <Nav />
      <section className="section">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold">Treningi i dieta</h1>
          <p className="mt-3 text-neutral-700 max-w-2xl">
            Indywidualne podejście: plany treningowe, makra, konsultacje i monitorowanie postępów. Wkrótce panel klienta.
          </p>


          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-neutral-200 p-6">
              <h3 className="font-semibold">Plany treningowe</h3>
              <p className="mt-2 text-sm text-neutral-700">Split/FBW, progresja obciążeń, technika, mobilność.</p>
            </div>
            <div className="rounded-3xl border border-neutral-200 p-6">
              <h3 className="font-semibold">Dieta i makra</h3>
              <p className="mt-2 text-sm text-neutral-700">Redukcja, recomposition, zdrowe nawyki, elastyczność.</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

