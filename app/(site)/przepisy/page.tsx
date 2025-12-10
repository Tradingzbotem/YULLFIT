// app/(site)/przepisy/page.tsx
import Image from "next/image";
import ImgOrPlaceholder from "./ImgOrPlaceholder";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Przepisy | YullFit",
  description:
    "5 prostych, zbilansowanych posiłków na start — składniki, przygotowanie, makro i mikro. Lekka inspiracja na zdrowy dzień.",
};

type Macro = { kcal: number; b: number; w: number; t: number };
type Recipe = {
  slug: string;
  title: string;
  img: string; // ścieżka w public/recipes, np. "/recipes/kurczak-ryz-brokuly.jpg"
  desc?: string;
  ingredients: string[];
  steps: string[];
  macro: Macro;
  micro: string[];
};

const recipes: Recipe[] = [
  {
    slug: "kurczak-ryz-brokuły",
    title: "Kurczak z ryżem brązowym i brokułami",
    img: "/photos/obiad1.png",
    ingredients: [
      "150 g piersi z kurczaka (bez skóry)",
      "60 g suchego ryżu brązowego (po ugotowaniu ~180–200 g)",
      "200 g brokułów",
      "1 łyżka (≈15 ml) oliwy extra virgin",
      "Sól, pieprz, papryka słodka, czosnek w proszku",
    ],
    steps: [
      "Ugotuj ryż zgodnie z instrukcją.",
      "Kurczaka dopraw i usmaż lub upiecz (200°C, ~20 min) z 1 łyżką oliwy.",
      "Brokuły ugotuj na parze/blanszuj ~5 min, aby były jędrne.",
      "Podaj: ryż + kurczak + brokuły. Opcjonalnie skrop oliwą.",
    ],
    macro: { kcal: 500, b: 45, w: 55, t: 12 },
    micro: [
      "Witamina C z brokułów (~100–120 mg)",
      "Wit. B6 i żelazo z kurczaka",
      "Błonnik z ryżu brązowego (~3–4 g)",
      "Jednonienasycone tłuszcze z oliwy",
    ],
  },
  {
    slug: "losos-batat-szpinak",
    title: "Łosoś pieczony z batatem i szpinakiem",
    img: "/photos/Łosoś pieczony z batatem i szpinakiem.png",
    ingredients: [
      "130 g filetu z łososia",
      "200 g batata",
      "100 g świeżego szpinaku",
      "1 łyżka (≈15 ml) oliwy z oliwek",
      "½ cytryny + koperek/pietruszka",
      "Sól, pieprz",
    ],
    steps: [
      "Nagrzej piekarnik do 200°C. Batata pokrój, skrop ½ łyżki oliwy, piecz 20–25 min.",
      "Łososia dopraw, skrop cytryną i piecz obok batata ~12–15 min.",
      "Szpinak krótko podsmaż na ½ łyżki oliwy (1–2 min).",
      "Podaj: batat + łosoś + szpinak. Udekoruj zieleniną.",
    ],
    macro: { kcal: 550, b: 35, w: 45, t: 22 },
    micro: [
      "Kwasy omega-3 z łososia",
      "Witamina A i błonnik z batata",
      "Żelazo i magnez ze szpinaku",
      "Jednonienasycone tłuszcze z oliwy",
    ],
  },
  {
    slug: "indyk-kasza-jaglana-warzywa",
    title: "Pierś indyka z kaszą jaglaną i warzywami",
    img: "/photos/Pierś indyka z kaszą jaglaną i warzywami.png",
    ingredients: [
      "150 g piersi z indyka",
      "50 g suchej kaszy jaglanej (po ugotowaniu ~150–170 g)",
      "150 g mieszanki warzyw (papryka, cukinia, marchew)",
      "1 łyżka (≈15 ml) oleju rzepakowego",
      "Tymianek, rozmaryn, pieprz, sól",
    ],
    steps: [
      "Kaszę opłucz i ugotuj (ok. 50 g w ~150 ml wody).",
      "Indyka dopraw i usmaż na ½ łyżki oleju lub upiecz.",
      "Warzywa podsmaż na pozostałym tłuszczu 5–7 min (sprężyste).",
      "Podaj: kasza + indyk + warzywa.",
    ],
    macro: { kcal: 480, b: 40, w: 50, t: 10 },
    micro: [
      "Wit. C i A z warzyw",
      "Magnez i fosfor z kaszy jaglanej",
      "Niacyna (B3) z indyka",
    ],
  },
  {
    slug: "tofu-quinoa-brokuly",
    title: "Tofu w sosie sojowo-imbirowym z komosą i brokułami",
    img: "/photos/Tofu w sosie sojowo-imbirowym z komosą i brokułami.png",
    ingredients: [
      "200 g twardego tofu",
      "60 g suchej komosy ryżowej (po ugotowaniu ~160–170 g)",
      "150 g brokułów",
      "1 łyżka (≈15 ml) oleju sezamowego",
      "Sos: 1 łyżka sosu sojowego pół-light + imbir + czosnek",
      "Opcj. 1 łyżeczka sezamu",
    ],
    steps: [
      "Ugotuj komosę ryżową.",
      "Tofu odsącz, pokrój i podsmaż na oleju sezamowym do złocistego koloru.",
      "Dodaj sos sojowo-imbirowy i podsmaż jeszcze ~2 min.",
      "Brokuły ugotuj na parze/blanszuj ~5 min. Podaj z komosą i tofu.",
    ],
    macro: { kcal: 520, b: 25, w: 55, t: 20 },
    micro: [
      "Wapń i żelazo z tofu",
      "Błonnik i witamina C z brokułów",
      "Magnez i cynk z komosy",
    ],
  },
  {
    slug: "omlet-chleb-salatka",
    title: "Omlet z 2 jaj z pieczywem pełnoziarnistym i sałatką",
    img: "/photos/Omlet z 2 jaj z pieczywem pełnoziarnistym i sałatką.png",
    ingredients: [
      "2 duże jaja (~120 g)",
      "40 g chleba pełnoziarnistego",
      "100 g pomidorków koktajlowych",
      "50 g mixu sałat",
      "1 łyżeczka (≈5 ml) oliwy do sałatki",
      "Pieprz, oregano, bazylia",
    ],
    steps: [
      "Roztrzep jajka, dopraw i usmaż omlet (bez tłuszczu lub minimalnie).",
      "Pieczywo podpiecz w tosterze.",
      "Pomidorki przekrój, wymieszaj z sałatą i oliwą. Podaj razem.",
    ],
    macro: { kcal: 430, b: 23, w: 35, t: 18 },
    micro: [
      "Wit. A i K z sałaty",
      "Likopen z pomidorów",
      "Cholina z jaj",
    ],
  },
];

export default function RecipesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* HERO */}
      <section className="mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Przepisy</h1>
        <p className="mt-3 text-white/70">
          5 prostych obiadów na start – szybkie, zbilansowane, z makro i przykładowymi mikroelementami. Dodamy zdjęcia wkrótce.
        </p>
      </section>

      {/* GRID PRZEPISÓW */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {recipes.map((r) => (
          <article
            key={r.slug}
            className="rounded-3xl bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 ring-1 ring-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <ImgOrPlaceholder src={r.img} alt={r.title} />
            <div className="mt-5 space-y-4">
              <h2 className="text-2xl font-bold">{r.title}</h2>
              {r.desc && <p className="text-white/70">{r.desc}</p>}

              <div>
                <h3 className="font-semibold">Składniki (1 porcja):</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-white/80">
                  {r.ingredients.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">Przygotowanie:</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-white/80">
                  {r.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                <div>
                  <h4 className="font-semibold">Makro (orientacyjne):</h4>
                  <p className="mt-2 text-white/80">
                    Kalorie: ~{r.macro.kcal} kcal<br />
                    Białko: ~{r.macro.b} g<br />
                    Węglowodany: ~{r.macro.w} g<br />
                    Tłuszcze: ~{r.macro.t} g
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Mikro (przykładowe):</h4>
                  <ul className="mt-2 list-disc pl-5 text-white/80">
                    {r.micro.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Minimalny dół strony dla oddechu */}
      <div className="h-8" />
    </main>
  );
}
