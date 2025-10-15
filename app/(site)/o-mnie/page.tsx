// app/(site)/o-mnie/page.tsx
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';


export default function OMniePage() {
  return (
    <main>
      <Nav />
      <section className="section">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold">O mnie</h1>
          <p className="mt-3 text-neutral-700">
            Krótka historia, kwalifikacje, filozofia pracy z podopiecznymi i wartości marki YULLFIT.
          </p>


          <div className="mt-8 prose prose-neutral">
            <p>
              Tu dodasz bio, certyfikaty, zdjęcia (np. kolaż), case studies oraz linki do social mediów.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

