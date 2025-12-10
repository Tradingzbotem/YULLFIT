import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  description:
    'Zasady przetwarzania danych osobowych w serwisie YULLFIT: administrator, cele, podstawy prawne, okresy przechowywania, prawa użytkownika oraz pliki cookies.',
  alternates: { canonical: '/polityka-prywatnosci' },
  robots: { index: true, follow: true },
};

export default function PolitykaPrywatnosciPage() {
  return (
    <main>
      <section className="section">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">Polityka prywatności</h1>
          <p className="mt-2 text-sm text-white/60">Obowiązuje od: 23.10.2025</p>

          <p className="mt-6 text-white/80">
            Niniejszy dokument wyjaśnia zasady przetwarzania danych osobowych oraz korzystania z plików cookies
            w serwisie YULLFIT (dalej: „Serwis”). Dbamy o prywatność i bezpieczeństwo danych zgodnie z RODO.
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-white">Administrator danych</h2>
          <p className="mt-3 text-white/80">
            Administratorem danych osobowych jest YULLFIT (dalej: „Administrator”). Kontakt: <a className="link-underline" href="mailto:kontakt@yullfit.pl">kontakt@yullfit.pl</a>.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Zakres i źródło danych</h2>
          <p className="mt-3 text-white/80">
            Przetwarzamy dane podane dobrowolnie w formularzach (np. imię i nazwisko, telefon, e‑mail, treść
            wiadomości) oraz dane techniczne związane z korzystaniem z Serwisu (np. adres IP, identyfikatory
            cookies, dane o urządzeniu i przeglądarce).
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Cele i podstawy prawne przetwarzania</h2>
          <ul className="mt-3 space-y-2 text-white/80 list-disc pl-5">
            <li>obsługa zapytań i kontaktu – art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora), a w razie wyrażenia zgody – art. 6 ust. 1 lit. a RODO,</li>
            <li>realizacja zamówień/usług – art. 6 ust. 1 lit. b RODO (wykonanie umowy),</li>
            <li>rozliczenia i obowiązki podatkowe – art. 6 ust. 1 lit. c RODO (obowiązek prawny),</li>
            <li>statystyka, analiza i bezpieczeństwo Serwisu – art. 6 ust. 1 lit. f RODO.</li>
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-white">Okres przechowywania</h2>
          <p className="mt-3 text-white/80">
            Dane przechowujemy przez czas niezbędny do realizacji wskazanych celów, nie dłużej niż jest to wymagane
            przepisami prawa lub do czasu cofnięcia zgody (jeśli podstawą jest zgoda), a w przypadku roszczeń – do
            upływu terminów przedawnienia.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Odbiorcy danych</h2>
          <p className="mt-3 text-white/80">
            Dane mogą być powierzane podmiotom przetwarzającym na zlecenie Administratora, takim jak dostawcy hostingu,
            systemów mailingowych, narzędzi analitycznych, systemów płatności czy usług IT – wyłącznie w zakresie
            niezbędnym do realizacji usług, na podstawie umów powierzenia i z zachowaniem bezpieczeństwa.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Przekazywanie poza EOG</h2>
          <p className="mt-3 text-white/80">
            Jeśli dochodzi do przekazywania danych poza Europejski Obszar Gospodarczy, stosujemy odpowiednie zabezpieczenia
            prawne przewidziane przez RODO (np. standardowe klauzule umowne). Szczegóły na żądanie użytkownika.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Prawa użytkownika</h2>
          <ul className="mt-3 space-y-2 text-white/80 list-disc pl-5">
            <li>dostęp do danych, sprostowanie, usunięcie, ograniczenie przetwarzania,</li>
            <li>przenoszenie danych,</li>
            <li>sprzeciw wobec przetwarzania opartego na art. 6 ust. 1 lit. f RODO,</li>
            <li>cofnięcie zgody w dowolnym momencie (jeśli przetwarzanie odbywa się na jej podstawie),</li>
            <li>wniesienie skargi do Prezesa UODO.</li>
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-white">Pliki cookies i technologie podobne</h2>
          <p className="mt-3 text-white/80">
            Serwis może wykorzystywać pliki cookies niezbędne do działania, a za zgodą użytkownika – także analityczne i
            funkcjonalne. Użytkownik może zarządzać cookies z poziomu przeglądarki. Wyłączenie niektórych cookies może
            ograniczyć funkcjonalność Serwisu.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Bezpieczeństwo</h2>
          <p className="mt-3 text-white/80">
            Stosujemy środki techniczne i organizacyjne odpowiednie do ryzyk, w szczególności szyfrowanie transmisji (HTTPS),
            kontrolę dostępu i minimalizację zakresu danych.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Kontakt</h2>
          <p className="mt-3 text-white/80">
            W sprawach dotyczących prywatności prosimy o kontakt: <a className="link-underline" href="mailto:kontakt@yullfit.pl">kontakt@yullfit.pl</a>.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-white">Zmiany dokumentu</h2>
          <p className="mt-3 text-white/80">
            Zastrzegamy sobie prawo do aktualizacji niniejszej polityki. Aktualna wersja jest zawsze dostępna pod adresem
            /polityka-prywatnosci.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}


