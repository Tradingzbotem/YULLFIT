// components/HeroBand.tsx
import Image from 'next/image';


export default function HeroBand() {
  return (
    <section className="section relative">
      <div className="relative mx-auto max-w-6xl px-4 h-[70vh] min-h-[520px] hero-fallback-bg">
        {/* Centered vertical band */}
        <div className="absolute inset-0 flex items-stretch justify-center">
          <div className="relative w-[22%] min-w-[240px] max-w-[360px] my-8 rounded-3xl overflow-hidden shadow-xl">
            {/* Background image inside the band */}
            <div className="absolute inset-0">
              <Image
                src="/hero.jpg"
                alt="Siłownia, ciężary — tło YULLFIT"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-neutral-200/55 backdrop-blur-[1.5px]" />
            </div>
            {/* Branding text on half of the band */}
            <div className="relative h-full flex">
              <div className="w-1/2 flex items-center justify-center">
                <span className="text-4xl md:text-5xl font-black tracking-tight">YULLFIT</span>
              </div>
              <div className="w-1/2" />
            </div>
          </div>
        </div>


        {/* Hero copy (left & right of band) */}
        <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-[1fr_22%_1fr] gap-0">
          {/* Left copy */}
          <div className="hidden md:flex items-center pr-8">
            <div className="max-w-md">
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
                Trening. Dieta. Styl życia.
              </h1>
              <p className="mt-3 text-neutral-600">
                Marka własna: blog, współprace i konsultacje online. E‑booki i plany stworzone, by
                realnie dowozić efekty — bez zbędnego szumu.
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href="/(site)/treningi-dieta"
                  className="inline-flex items-center rounded-xl bg-black text-white px-4 py-2 text-sm font-semibold hover:opacity-90"
                >
                  Treningi i dieta
                </a>
                <a
                  href="/(site)/kontakt"
                  className="inline-flex items-center rounded-xl border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50"
                >
                  Skontaktuj się
                </a>
              </div>
            </div>
          </div>
          {/* Middle spacer for band alignment */}
          <div className="hidden md:block" />
          {/* Right copy */}
          <div className="hidden md:flex items-center pl-8 justify-end">
            <div className="max-w-md text-right">
              <p className="text-neutral-600">
                E‑booki i konsultacje — wkrótce start zapisów.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

