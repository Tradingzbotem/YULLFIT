// app/(site)/sklep/page.tsx
import Link from 'next/link';

const products = [
  {
    title: 'Ebook – Fit słodkości',
    price: '33,99 zł',
    rating: null,
    href: '#',
  },
  {
    title: 'Ebook – Jadłospis 14-dniowy',
    price: '33,99 zł',
    rating: null,
    href: '#',
  },
  {
    title: 'FORMA Z YULLFIT – eBook',
    price: '34,99 zł',
    rating: '5.00',
    href: '#',
  },
];

export default function ShopPage() {
  return (
    <main>
      {/* Header */}
      <section className="section border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight gradient-text">Sklep</h1>
        </div>
      </section>

      {/* Product grid */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <article key={p.title} className="rounded-3xl border border-neutral-200 overflow-hidden bg-white hover:shadow-md hover-lift">
                <div
                  className="aspect-[4/3] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(0,0,0,0.20), rgba(0,0,0,0.05)), url('/hero.jpg')",
                  }}
                />
                <div className="p-5">
                  <h3 className="text-base md:text-lg font-semibold leading-snug">{p.title}</h3>
                  <div className="mt-1 text-sm text-neutral-600">
                    {p.rating ? (
                      <span>
                        Oceniono <strong>{p.rating}</strong> na 5
                      </span>
                    ) : (
                      <span>&nbsp;</span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-semibold">{p.price}</span>
                    <Link href={p.href} className="btn btn-primary">
                      Dodaj do koszyka
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA block */}
      <section className="section-alt" id="instagram">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 text-center">
          <h2 className="mt-2 text-xl md:text-2xl font-extrabold gradient-text">Zapraszam na bezpłatną konsultacje</h2>
        </div>
      </section>
    </main>
  );
}


