'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type SupportedLanguage = 'pl' | 'en' | 'ru';

type TranslationDictionary = Record<string, unknown>;

type I18nContextValue = {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  // Returns a localized string; falls back to EN or the key
  t: (key: string) => string;
  // Returns raw localized value of any type (arrays/objects supported); falls back to EN; undefined if missing
  tv: <T = unknown>(key: string) => T | undefined;
};

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function getFromObjectByPath(obj: TranslationDictionary, path: string): string | undefined {
  const segments = path.split('.') as string[];
  let current: unknown = obj;
  for (const seg of segments) {
    if (current == null || typeof current !== 'object') return undefined;
    current = (current as Record<string, unknown>)[seg];
  }
  if (typeof current === 'string') return current as string;
  return undefined;
}

const dictionaries: Record<SupportedLanguage, TranslationDictionary> = {
  pl: {
    // konto UI (scalane z lib/yullfit/i18n)
    ui_dashboard: 'Dashboard',
    ui_journal: 'Dziennik',
    ui_training: 'Trening',
    ui_nutrition: 'Odżywianie',
    ui_hydration: 'Woda',
    ui_sleep_stress: 'Sen',
    ui_measures_photos: 'Pomiary & Zdjęcia',
    ui_goals_plan: 'Cele & Plan',
    ui_coach: 'Trener',
    ui_add_meal: 'Dodaj posiłek',
    ui_water: 'Woda',
    ui_sleep: 'Sen',
    ui_stress: 'Stres',
    ui_saved: 'Zapisano',
    ui_today: 'Dziś',
    ui_yesterday: 'Wczoraj',
    ui_minus7: '−7',
    ui_plus7: '+7',
    ui_edit_today: 'Edytuj dzisiejszy wpis',
    ui_day: 'Dzień',
    nav: {
      brand: 'YULLFIT',
      links: {
        home: 'Home',
        recipes: 'Przepisy',
        about: 'O mnie',
        motivation: 'Motywacja',
        shop: 'Programy',
        collaboration: 'Współpraca',
      },
      admin: 'Panel admina',
      cta: 'Zaloguj się',
      login: 'Zaloguj się',
      signup: 'Załóż konto',
      logout: 'Wyloguj',
      account: 'Konto',
      language: 'Język',
      menu: 'Menu',
    },
    hero: {
      title: 'Otrzymaj plan krok po kroku do wymarzonej sylwetki',
      subtitle:
        'Chcesz smacznie jeść i chudnąć? Wybierz program i ruszaj do celu.',
      btn: {
        primary: 'Wypróbuj za darmo',
        secondary: 'Wybierz kurs',
      },
      cardText: 'E‑booki i konsultacje — wkrótce start zapisów.',
    },
    footer: {
      tagline: 'Zdrowie, trening, dieta — treści i produkty, które dowożą efekty.',
      about: 'O mnie',
      contact: 'Kontakt',
      privacy: 'Polityka prywatności',
    },
    home: {
      tiles: {
        t1: {
          title: 'Treningi i dieta',
          sub: 'Indywidualne plany, makro, rozpiski i progres.',
          cta: 'Zobacz więcej →',
        },
        t2: {
          title: 'O mnie',
          sub: 'Kim jestem i jak pracuję — filozofia YULLFIT.',
          cta: 'Czytaj →',
        },
        t3: {
          title: 'Kontakt & współprace',
          sub: 'Zapytania komercyjne, konsultacje, media.',
          cta: 'Napisz →',
        },
      },
      stats: {
        count: '10 000+',
        label: 'Kobiet osiągnęło wynik razem ze mną',
      },
      cta2: {
        title: 'E‑booki i konsultacje online',
        sub: 'Startujemy wkrótce: kompendia dietetyczne i programy treningowe, wsparte konsultacjami 1:1.',
        btn: {
          primary: 'Zgłoś się na listę',
          secondary: 'Poznaj podejście',
        },
      },
      courses: {
        title: 'Otwarte kursy i maratony',
        cta: 'Zobacz program',
      },
      aboutIntro: {
        title: 'Poznajmy się',
        cta: 'Wybierz kurs',
      },
      questions: {
        title: 'Masz pytania? Z chęcią pomogę!',
        cta: 'Zadaj pytanie',
      },
      // Added keys
      tilesShort: {
        t1: { title: 'Treningi', desc: 'Siłowe, biegowe, mobilność — progres bez przeciążeń.' },
        t2: { title: 'Odżywianie', desc: 'Prosta, smaczna dieta i nawyki, które zostają.' },
        t3: { title: 'Społeczność', desc: 'Wsparcie, motywacja i wspólne wyzwania.' },
      },
      programs: {
        title: 'Programy',
        training: {
          title: 'Konsultacja',
          b1: 'Plan siłowy + zdrowe odżywianie',
          b2: 'Cykl progresji 3 tygodnie',
          b3: 'Wsparcie i technika',
        },
        diet: {
          title: 'Zdrowe odżywianie',
          b1: 'Indywidualne plany',
          b2: 'Proste przepisy',
          b3: 'Realne nawyki',
        },
        cta: 'Zobacz program',
      },
      about: {
        title: 'Kim jestem',
        p1: 'Tworzę YullFit, aby dawać proste i skuteczne rozwiązania: trening, dieta, wsparcie. Bez skomplikowanych schematów.',
        cta: 'Poznaj mnie',
      },
      finalCta: {
        title: 'Dołącz do programu YullFit — zmień swoje ciało i styl życia',
        btnPrimary: 'Zapisz się',
        btnSecondary: 'Dowiedz się więcej',
      },
    },
    languageName: {
      pl: 'Polski',
      en: 'English',
      ru: 'Русский',
    },
    contact: {
      title: 'Kontakt',
      subtitle: 'Współprace, media i konsultacje — napisz wiadomość.',
      responseTime: 'Odpowiadam zazwyczaj w ciągu 24 godzin.',
      form: {
        name: 'Imię i nazwisko',
        phone: 'Numer telefonu',
        message: 'Treść wiadomości',
        submit: 'Wyślij',
      },
      error: 'Nie udało się wysłać. Spróbuj ponownie.',
      channels: {
        email: 'E‑mail',
        instagram: 'Instagram',
        telegram: 'Telegram',
      },
      sent: 'Dzięki! Formularz jest na razie w trybie demo — tu podepniemy backend (np. form action / Resend / Email).',
      disclaimer: 'Twoje dane wykorzystuję wyłącznie do kontaktu zwrotnego. Nie udostępniam ich podmiotom trzecim.',
    },
    aboutPage: {
      title: 'Kim jestem',
      p1: 'Jestem kobietą, która kocha ruch. Z bieżni i leśnych ścieżek przynoszę do domu medale za biegi uliczne i górskie, a z sali treningowej – pewność siebie i spokój. Łączę bieganie z treningiem siłowym, aby ciało było nie tylko szybsze, ale też silne, stabilne i odporne na kontuzje.',
      medalsTitle: 'Medale i starty',
      medalsP1: 'Startuję regularnie, od krótkich dystansów po półmaratony. Uwielbiam uczucie, kiedy linia mety spotyka się z moją pracą z tygodni i miesięcy. Medale traktuję nie jak dekoracje, ale przypomnienie, że konsekwencja wygrywa z perfekcją.',
      certsTitle: 'Certyfikaty i kwalifikacje',
      certsP1: 'Ukończyłam specjalistyczne szkolenia z zakresu treningu siłowego, przygotowania motorycznego oraz dietetyki praktycznej. Dzięki temu łączę wiedzę naukową z doświadczeniem w terenie – od planowania cyklu biegowego po kształtowanie nawyków żywieniowych.',
      philosophyTitle: 'Filozofia YullFit',
      philosophyP1: 'Wierzę w proste, skuteczne rozwiązania. Program ma działać w Twojej codzienności, nie odwrotnie. Najpierw fundamenty: sen, regeneracja, ruch, odżywianie. Potem dopiero ambicja i tempo. Tak buduje się formę, która zostaje.',
      quote: 'Najlepszy plan to ten, który wykonasz – konsekwentnie, krok po kroku.',
      forYouTitle: 'Co dla Ciebie zrobię',
      li1: '• Ułożę treningi biegowe i siłowe dopasowane do Twojego czasu i celu.',
      li2: '• Przygotuję prostą, smaczną dietę bez skrajności i bez liczenia do bólu.',
      li3: '• Zaplanuję progres: objętość, intensywność i regenerację – bez przetrenowania.',
      li4: '• Poprowadzę Cię 1:1 lub w programie grupowym, z jasnymi zadaniami i wsparciem.',
      li5: '• Wytłumaczę „dlaczego”, żebyś rozumiała swoje treningi i była niezależna.',
      ctaPrograms: 'Zobacz programy',
      ctaContact: 'Napisz do mnie',
      imageAlt: 'Trenerka YullFit',
    },
    trainingDiet: {
      title: 'Treningi i dieta',
      intro: 'Indywidualne podejście: plany treningowe, makro, konsultacje i monitorowanie postępów. Wkrótce panel klienta.',
      cards: {
        training: { title: 'Plany treningowe', desc: 'Split/FBW, progresja obciążeń, technika, mobilność.' },
        diet: { title: 'Dieta i makro', desc: 'Redukcja, recomposition, zdrowe nawyki, elastyczność.' },
      },
    },
    trainingDietPage: {
      heroTitle: 'Treningi i dieta — bez skrajności, z realnym efektem',
      heroSubtitle: 'Prosty system, który działa. Plan dopasowany do Twojego życia, smaczne jedzenie i wsparcie 1:1.',
      ctaTrain: 'Indywidualny trening',
      ctaDiet: 'Świadome odżywianie',
      statClients: 'Setki podopiecznych',
      statSupport: 'Empatyczne wsparcie',
      forWhomTitle: 'Dla kogo jest ten program?',
      forWhom: {
        i1: { title: 'Na spokojnie', desc: 'Chcesz zacząć bez presji i restrykcji' },
        i2: { title: 'Dom lub siłownia', desc: 'Plan działa w każdych warunkach' },
        i3: { title: 'Zdrowe relacje z jedzeniem', desc: 'Bez zakazów — świadome wybory' },
      },
      whatYouGetTitle: 'Co otrzymasz',
      whatYouGet: [
        'Plan treningowy dopasowany do celu i czasu',
        'Jadłospis z prostymi, smacznymi posiłkami',
        'Stały kontakt przez Telegram i szybkie korekty planu',
        'Proste nawyki: woda, sen, ruch — bez skrajności',
      ],
      weeklyPlanTitle: 'Plan tygodniowy (przykład)',
      weekly: {
        mon: { d: 'Poniedziałek', p: 'Trening całego ciała 30–40 min + spacer' },
        tue: { d: 'Wtorek', p: 'Lekki dzień: mobilność + 8–10k kroków' },
        wed: { d: 'Środa', p: 'Trening siłowy góra ciała 30 min' },
        thu: { d: 'Czwartek', p: 'Świadome odżywianie: gotowe przepisy + lista zakupów' },
        fri: { d: 'Piątek', p: 'Trening siłowy dół ciała 30–40 min' },
        sat: { d: 'Sobota', p: 'Aktywna regeneracja: rower/Spacer' },
        sun: { d: 'Niedziela', p: 'Odpoczynek, planowanie tygodnia' },
      },
      mealsTitle: 'Przykładowe posiłki',
      meals: {
        salad: { name: 'Sałatka', note: 'Lekka i sycąca', alt: 'Zdjęcie sałatki' },
        lunch: { name: 'Zdrowy obiad', note: 'Prosto i szybko', alt: 'Zdrowy obiad' },
        sweets: { name: 'Zdrowe słodkości', note: 'Słodkie bez wyrzutów', alt: 'Zdrowe słodkości' },
      },
      pricingTitle: 'Cennik i porównanie',
      onceSuffix: '/ jednorazowo',
      chooseProgram: 'Wybierz program',
      faqTitle: 'FAQ',
      faq: {
        q1: { q: 'Czy muszę mieć siłownię?', a: 'Nie. Plan dostosuję do domu, pleneru lub siłowni.' },
        q2: { q: 'Czy dieta jest restrykcyjna?', a: 'Nie. Uczymy świadomego jedzenia i elastycznych zamienników.' },
        q3: { q: 'Jak wygląda kontakt?', a: 'Przez Telegram — szybkie wsparcie i korekty planu.' },
      },
      finalTitle: 'Zrób pierwszy krok — dziś',
      finalDesc: 'Wybierz program. Resztę przejdziemy razem — krok po kroku.',
    },
    orderForm: {
      title: 'Zamów program',
      subtitle: 'Wyślij zgłoszenie – oddzwonię/odpiszę tego samego dnia.',
      name: 'Imię i nazwisko *',
      phone: 'Telefon *',
      email: 'E‑mail (opcjonalnie)',
      message: 'Wiadomość (opcjonalnie)',
      placeholderName: 'Jan Kowalski',
      placeholderPhone: '+48 600 000 000',
      placeholderEmail: 'twoj@email.pl',
      placeholderMessage: 'Napisz o celu, kontuzjach, preferencjach...',
      sending: 'Wysyłanie...',
      submit: 'Wyślij zgłoszenie',
      success: 'Dziękuję! Skontaktuję się z Tobą wkrótce.',
      errorName: 'Podaj imię i nazwisko.',
      errorPhone: 'Podaj poprawny numer telefonu.',
      errorGeneric: 'Błąd wysyłki',
    },
    trialModal: {
      title: 'Bezpłatny próbny dostęp',
      desc: 'Zostaw swoje dane, a wyślemy dostęp do przykładowego treningu i jadłospisu.',
      fields: {
        email: 'Email',
        name: 'Imię',
      },
      actions: {
        submit: 'Wyślij',
        cancel: 'Anuluj',
      },
      alert: 'Dzięki! Wersja demo — podłączymy później backend.',
    },
    landing: {
      hero: {
        title: 'Yull Fit — Twoja droga do zdrowia i energii',
        subtitle: 'Realne efekty bez skrajności. Trening, odżywianie i wsparcie — w jednym miejscu.',
        primaryCta: 'Zacznij teraz',
        secondaryCta: 'Dowiedz się więcej',
        offerCta: 'Oferta',
        stat1: 'Setki zadowolonych podopiecznych',
        stat2: 'Empatyczne podejście',
      },
      why: {
        title: 'Dlaczego Yull Fit?',
        items: {
          simplicity: { title: 'Prosto i skutecznie', desc: 'Zero ekstremów. Małe kroki, które składają się na duży efekt.' },
          fit: { title: 'Ruch dopasowany do Ciebie', desc: 'Dom, siłownia lub spacer — znajdziesz formę, którą polubisz.' },
          relationship: { title: 'Zdrowe relacje z jedzeniem', desc: 'Bez zakazów i nakazów. Nauczysz się jeść świadomie.' },
        },
      },
      how: {
        title: 'Jak to działa',
        stepLabel: 'Krok',
        steps: {
          s1: { title: 'Wypełnij krótki formularz', desc: 'Zrozumiem Twoje cele, styl życia i preferencje.' },
          s2: { title: 'Ułóżmy plan', desc: 'Dopasowany trening i odżywianie bez skrajności.' },
          s3: { title: 'Działamy razem', desc: 'Stała komunikacja i wsparcie.' },
        },
      },
      programs: {
        title: 'Wybierz swój program',
        priceSuffix: '/ jednorazowo',
        detailsCta: 'Zobacz szczegóły',
        badge: { premium: 'Premium', standard: 'Standard' },
        cards: {
          training: {
            name: 'Indywidualny trening',
            subtitle: 'Plan dopasowany do Ciebie',
            desc: 'Pełna opieka i wsparcie — trening, dieta, konsultacje oraz kontakt 1:1.',
            features: {
              f1: 'Plan treningowy dopasowany do celu i sprzętu domowego lub siłowni',
              f2: 'Indywidualnie zaplanowana dieta z analizą Twoich potrzeb',
              f3: 'Konsultacje online — rozmowy na kamerce lub przez Telegram',
              f4: 'Analiza postępów i korekty planu w trakcie trwania programu',
              f5: 'Możliwość przedłużenia programu na kolejne tygodnie w niższej cenie',
            },
          },
          nutrition: {
            name: 'Świadome odżywianie',
            subtitle: 'Smacznie i prosto',
            desc: 'Dieta bez restrykcji — poznaj sposoby na jedzenie, które zostaje z Tobą na lata.',
            features: {
              f1: 'Zbilansowany plan odżywiania z przykładowymi potrawami',
              f2: 'Bez restrykcji — jesz to, co lubisz w zdrowej formie',
              f3: 'Słodkie przekąski w planie — bez wyrzutów sumienia',
              f4: 'Gotowe przepisy i listy zakupowe',
              f5: 'Budowanie trwałych nawyków żywieniowych',
            },
          },
        },
      },
      blog: {
        title: 'Motywacja i wiedza',
        read: 'Czytaj',
        posts: {
          p1: 'Jak zacząć bez presji?',
          p2: '5 prostych obiadów na start',
          p3: 'Spacer — niedoceniana supermoc',
        },
      },
      community: {
        title: 'Dołącz do społeczności Yull Fit',
        desc: 'Wsparcie, inspiracja i normalność. Zapisz się do newslettera — zero spamu.',
        emailPlaceholder: 'Twój email',
        submit: 'Zapisz się',
      },
    },
    motivation: {
      hero: {
        titlePrefix: 'Motywacja —',
        titleHighlight: 'zmiana zaczyna się w bólu',
        subtitle: 'Nie ma skrótów ani cudów. Jest decyzja — i droga. Ten tekst jest po to, byś na tej drodze wytrwał(a).',
        ctaNow: 'Działaj teraz',
        ctaChoose: 'Wybierz program',
      },
      article: {
        h1: 'Nie ma skrótów. Nie ma cudów.',
        p1: 'Jest Ty – i decyzja. Decyzja, by wstać, kiedy inni zostają w łóżku. Decyzja, by zrobić krok dalej, choć wczoraj było trudno. By nie szukać wymówek, tylko dowodów, że możesz.',
        p1b: 'W ciszy, gdzie zostaje tylko Twój oddech i pot, rodzi się prawdziwa zmiana. Nie ta z filtrów, ale ta, która zmienia sposób myślenia, chodzenia i oddychania. Ból nie jest wrogiem — to nauczyciel. Sygnał, że ciało i głowa zaczynają mówić jednym językiem.',
        img1Alt: 'Motywacja — trening i wytrwałość',
        quote1: '„To, co dziś boli, jutro buduje. Ból jest ceną wolności od wymówek.”',
        h2: 'Trening to trans',
        p2a: 'W pewnym momencie nie ćwiczysz już tylko ciała — ćwiczysz umysł. Każde powtórzenie staje się jak oddech w medytacji: świadome, rytmiczne, skupione. Zmęczenie brzmi jak muzyka, którą znasz na pamięć. Wchodzisz w stan, w którym nie myślisz o niczym innym. To trans.',
        p2b: 'W tym stanie ciężar przestaje być przeciwnikiem, a staje się partnerem. Trening staje się Twoją formą terapii — nie uciekasz od życia, uczysz się je czuć pełniej. Z każdym ruchem stajesz się bardziej sobą.',
        img2Alt: 'Motywacja — konsekwencja w działaniu',
        h3: 'Rzeczy, których inni nie zrobią',
        p3a: 'Większość chce efektów bez drogi. Wyniku bez wysiłku. Ty robisz coś, czego inni nie potrafią — idziesz mimo bólu. To nie kara. To przywilej.',
        p3b: 'Każdy litr potu i każde „jeszcze jedno powtórzenie” to inwestycja w wersję siebie, której jeszcze nie znasz. Tę, która patrzy w lustro i mówi: „Nie zrobiłam tego, bo było łatwo. Zrobiłam to, bo było tego warte.”',
        h4: 'Dyscyplina ponad motywację',
        p4a: 'Motywacja jest falą — przychodzi i odchodzi. Dyscyplina to głos: „Zrób to, nawet jeśli Ci się nie chce.” To rytuał, który staje się Tobą. Sukces rodzi się nie w euforii, lecz wtedy, gdy nikt nie patrzy, a Ty i tak robisz swoje.',
        li1: 'Kiedy rezygnacja kusi, rodzi się charakter.',
        li2: 'Największy krok robisz wtedy, gdy się nie poddajesz.',
        h5: 'Ciało i umysł — jeden organizm',
        p5: 'Trening to nie tylko mięśnie. To walka o klarowność myśli, spokój i pewność siebie. Uczy pokory i siły. Z czasem zauważasz, że siła z sali przenosi się na życie: łatwiej znosisz stres, milczysz, gdy inni krzyczą, masz wewnętrzny spokój wojownika.',
        quote2: '„Nie trenujesz przeciwko światu. Trenujesz, by wygrać z wczorajszą wersją siebie.”',
        h6: 'Kiedyś zrozumiesz',
        p6: 'Przyjdzie dzień, w którym niemożliwe stanie się codziennością. Waga, która straszyła — to tylko liczba. Trening, który wykańczał — to rozgrzewka. Zrozumiesz, że sens nie był w celu, ale w drodze: w porażkach, potknięciach i kroplach potu, które szeptały: „Jeszcze raz. Jeszcze dziś.”',
        img3Alt: 'Motywacja — codzienna praca nad sobą',
        h7: 'Ty vs. Ty',
        p7: 'Nie porównuj się. Nie ścigaj z Instagramem. To wyścig z samym sobą. Każdego dnia podejmujesz lepsze decyzje. Coraz mniej potrzebujesz aplauzu, bo wiesz, że to co robisz, ma sens.',
        h8: 'Pamiętaj',
        remember1: 'Ból to informacja, nie wyrok.',
        remember2: 'Każdy dzień się liczy — nawet najtrudniejszy.',
        remember3: 'Dyscyplina zostaje, gdy motywacja znika.',
        remember4: 'Twoje ciało potrafi więcej, niż myślisz.',
        remember5: 'Trening to rozmowa z samym sobą — słuchaj jej.',
        conclusion: 'To jest prawdziwa siła. To jest Twoja historia. To jest YullFit.',
      },
      cta: {
        title: 'Zrób pierwszy krok jeszcze dziś',
        desc: 'Wybierz program, który pasuje do Twojego celu. Resztę zrobimy razem — krok po kroku.',
        primary: 'Wybierz program',
        secondary: 'Zobacz plan tygodnia',
      },
      aside: {
        tip1Title: 'Dyscyplina > Motywacja',
        tip1Text: 'Zaplanuj 3 stałe pory treningu. Blokuj je w kalendarzu jak ważne spotkanie.',
        tip2Title: 'Mikro-kroki',
        tip2Text: 'Jeśli nie masz siły: 10 minut rozgrzewki + 2 serie. Zacznij. Reszta przyjdzie.',
        tip3Title: 'Streak',
        tip3Text: 'Zaznaczaj dni, gdy spełniasz 3 cele: woda, ruch, sen. 7 dni = mini nagroda.',
      },
    },
  },
  en: {
    // account UI
    ui_dashboard: 'Dashboard',
    ui_journal: 'Journal',
    ui_training: 'Training',
    ui_nutrition: 'Nutrition',
    ui_hydration: 'Hydration',
    ui_sleep_stress: 'Sleep',
    ui_measures_photos: 'Measures & Photos',
    ui_goals_plan: 'Goals & Plan',
    ui_coach: 'Coach',
    ui_add_meal: 'Add meal',
    ui_water: 'Water',
    ui_sleep: 'Sleep',
    ui_stress: 'Stress',
    ui_saved: 'Saved',
    ui_today: 'Today',
    ui_yesterday: 'Yesterday',
    ui_minus7: '−7',
    ui_plus7: '+7',
    ui_edit_today: 'Edit today entry',
    ui_day: 'Day',
    nav: {
      brand: 'YULLFIT',
      links: {
        home: 'Home',
        recipes: 'Recipes',
        about: 'About me',
        motivation: 'Motivation',
        shop: 'Programs',
        collaboration: 'Collaboration',
      },
      admin: 'Admin panel',
      cta: 'Try for free',
      login: 'Log in',
      signup: 'Sign up',
      logout: 'Log out',
      account: 'Account',
      language: 'Language',
      menu: 'Menu',
    },
    hero: {
      title: 'Get a step‑by‑step plan to your dream shape',
      subtitle:
        'Want to eat deliciously and lose weight? Choose a program and start.',
      btn: {
        primary: 'Try for free',
        secondary: 'Choose a course',
      },
      cardText: 'E‑books and consultations — sign‑ups opening soon.',
    },
    footer: {
      tagline: 'Health, training, diet — content and products that deliver results.',
      about: 'About me',
      contact: 'Contact',
      privacy: 'Privacy policy',
    },
    home: {
      tiles: {
        t1: {
          title: 'Training and diet',
          sub: 'Individual plans, macros, schedules and progress.',
          cta: 'See more →',
        },
        t2: {
          title: 'About me',
          sub: 'Who I am and how I work — the YULLFIT approach.',
          cta: 'Read →',
        },
        t3: {
          title: 'Contact & partnerships',
          sub: 'Commercial inquiries, consultations, media.',
          cta: 'Write →',
        },
      },
      stats: {
        count: '10,000+',
        label: 'Women achieved their results with me',
      },
      cta2: {
        title: 'E‑books and online consultations',
        sub: 'We launch soon: nutrition compendiums and training programs with 1:1 support.',
        btn: {
          primary: 'Join the list',
          secondary: 'Learn the approach',
        },
      },
      courses: {
        title: 'Open courses and marathons',
        cta: 'View program',
      },
      aboutIntro: {
        title: 'Let’s get acquainted',
        cta: 'Choose a course',
      },
      questions: {
        title: 'Do you have questions? I’ll gladly help!',
        cta: 'Ask a question',
      },
      // Added keys
      tilesShort: {
        t1: { title: 'Training', desc: 'Strength, running, mobility — progress without overload.' },
        t2: { title: 'Nutrition', desc: 'Simple, tasty diet and habits that stick.' },
        t3: { title: 'Community', desc: 'Support, motivation and shared challenges.' },
      },
      programs: {
        title: 'Programs',
        training: {
          title: 'Training',
          b1: 'Strength plan + mobility',
          b2: '8‑week progression cycle',
          b3: 'Support and technique',
        },
        diet: {
          title: 'Diet',
          b1: 'Individual macros',
          b2: 'Simple recipes',
          b3: 'Real habits',
        },
        cta: 'View program',
      },
      about: {
        title: 'Who I am',
        p1: 'I created YullFit to provide simple and effective solutions: training, diet, and support. No overcomplicated schemes.',
        cta: 'Get to know me',
      },
      finalCta: {
        title: 'Join the YullFit program — change your body and lifestyle',
        btnPrimary: 'Sign up',
        btnSecondary: 'Learn more',
      },
    },
    languageName: {
      pl: 'Polski',
      en: 'English',
      ru: 'Русский',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Partnerships, media and consultations — send a message.',
      responseTime: 'I usually reply within 24 hours.',
      form: {
        name: 'Full name',
        phone: 'Phone number',
        message: 'Message',
        submit: 'Send',
      },
      error: 'Failed to send. Please try again.',
      channels: {
        email: 'E‑mail',
        instagram: 'Instagram',
        telegram: 'Telegram',
      },
      sent: 'Thanks! The form is in demo mode for now — we will connect the backend here (e.g. form action / Resend / Email).',
      disclaimer: 'I use your data solely to return your message. I do not share it with third parties.',
    },
    aboutPage: {
      title: 'Who I am',
      p1: 'I am a woman who loves movement. From the treadmill and forest trails I bring home medals from road and mountain runs, and from the gym — confidence and calm. I combine running with strength training so the body is not only faster, but also strong, stable and resilient to injuries.',
      medalsTitle: 'Medals and races',
      medalsP1: 'I compete regularly, from short distances to half marathons. I love the feeling when the finish line meets weeks and months of work. I treat medals not as decorations, but as a reminder that consistency beats perfection.',
      certsTitle: 'Certificates and qualifications',
      certsP1: 'I have completed specialist courses in strength training, athletic preparation and practical nutrition. This lets me combine scientific knowledge with on‑the‑ground experience — from planning a running cycle to building nutrition habits.',
      philosophyTitle: 'YullFit philosophy',
      philosophyP1: 'I believe in simple, effective solutions. A program should work in your everyday life, not the other way around. First the foundations: sleep, recovery, movement, nutrition. Then ambition and pace. That is how you build lasting form.',
      quote: 'The best plan is the one you will execute — consistently, step by step.',
      forYouTitle: 'What I will do for you',
      li1: '• I will design running and strength training tailored to your time and goal.',
      li2: '• I will prepare a simple, tasty diet without extremes and without painful counting.',
      li3: '• I will plan progression: volume, intensity and recovery — without overtraining.',
      li4: '• I will guide you 1:1 or in a group program with clear tasks and support.',
      li5: '• I will explain the “why” so you understand your training and remain independent.',
      ctaPrograms: 'See programs',
      ctaContact: 'Write to me',
      imageAlt: 'YullFit coach',
    },
    trainingDiet: {
      title: 'Training and diet',
      intro: 'Individual approach: training plans, macros, consultations and progress tracking. Client panel coming soon.',
      cards: {
        training: { title: 'Training plans', desc: 'Split/FBW, load progression, technique, mobility.' },
        diet: { title: 'Diet and macros', desc: 'Cutting, recomposition, healthy habits, flexibility.' },
      },
    },
    trainingDietPage: {
      heroTitle: 'Training and diet — no extremes, real results',
      heroSubtitle: 'A simple system that works. A plan that fits your life, tasty food and 1:1 support.',
      ctaTrain: 'Individual training',
      ctaDiet: 'Conscious nutrition',
      statClients: 'Hundreds of clients',
      statSupport: 'Empathetic support',
      forWhomTitle: 'Who is this program for?',
      forWhom: {
        i1: { title: 'At your pace', desc: 'Start without pressure or restrictions' },
        i2: { title: 'Home or gym', desc: 'A plan that works anywhere' },
        i3: { title: 'Healthy relationship with food', desc: 'No bans — mindful choices' },
      },
      whatYouGetTitle: 'What you get',
      whatYouGet: [
        'Training plan tailored to your goal and time',
        'Meal plan with simple, tasty dishes',
        'Ongoing contact via Telegram and quick plan adjustments',
        'Simple habits: water, sleep, movement — without extremes',
      ],
      weeklyPlanTitle: 'Weekly plan (example)',
      weekly: {
        mon: { d: 'Monday', p: 'Full‑body training 30–40 min + walk' },
        tue: { d: 'Tuesday', p: 'Light day: mobility + 8–10k steps' },
        wed: { d: 'Wednesday', p: 'Upper body strength training 30 min' },
        thu: { d: 'Thursday', p: 'Conscious nutrition: ready recipes + shopping list' },
        fri: { d: 'Friday', p: 'Lower body strength training 30–40 min' },
        sat: { d: 'Saturday', p: 'Active recovery: bike/walk' },
        sun: { d: 'Sunday', p: 'Rest, week planning' },
      },
      mealsTitle: 'Sample meals',
      meals: {
        salad: { name: 'Salad', note: 'Light and filling', alt: 'Salad photo' },
        lunch: { name: 'Healthy lunch', note: 'Simple and quick', alt: 'Healthy lunch' },
        sweets: { name: 'Healthy sweets', note: 'Sweet without guilt', alt: 'Healthy sweets' },
      },
      pricingTitle: 'Pricing and comparison',
      onceSuffix: '/ one‑time',
      chooseProgram: 'Choose program',
      faqTitle: 'FAQ',
      faq: {
        q1: { q: 'Do I need a gym?', a: 'No. I will adapt the plan to home, outdoors or gym.' },
        q2: { q: 'Is the diet restrictive?', a: 'No. We learn mindful eating and flexible swaps.' },
        q3: { q: 'How is the contact?', a: 'Via Telegram — quick support and plan adjustments.' },
      },
      finalTitle: 'Take the first step — today',
      finalDesc: 'Choose a program. We will go through the rest together — step by step.',
    },
    orderForm: {
      title: 'Order program',
      subtitle: 'Send a request — I will call/reply the same day.',
      name: 'Full name *',
      phone: 'Phone *',
      email: 'E‑mail (optional)',
      message: 'Message (optional)',
      placeholderName: 'Jane Doe',
      placeholderPhone: '+44 7000 000 000',
      placeholderEmail: 'you@email.com',
      placeholderMessage: 'Write your goal, injuries, preferences…',
      sending: 'Sending...',
      submit: 'Send request',
      success: 'Thank you! I will contact you soon.',
      errorName: 'Enter full name.',
      errorPhone: 'Enter a valid phone number.',
      errorGeneric: 'Send error',
    },
    trialModal: {
      title: 'Free trial access',
      desc: 'Leave your details and we’ll send a sample workout and meal plan.',
      fields: {
        email: 'Email',
        name: 'Name',
      },
      actions: {
        submit: 'Send',
        cancel: 'Cancel',
      },
      alert: 'Thanks! Demo version — we’ll connect the backend later.',
    },
    landing: {
      hero: {
        title: 'Yull Fit — Your path to health and energy',
        subtitle: 'Real results without extremes. Training, nutrition and support — in one place.',
        primaryCta: 'Start now',
        secondaryCta: 'Learn more',
        offerCta: 'Offer',
        stat1: 'Hundreds of satisfied clients',
        stat2: 'Empathetic approach',
      },
      why: {
        title: 'Why Yull Fit?',
        items: {
          simplicity: { title: 'Simple and effective', desc: 'No extremes. Small steps adding up to big results.' },
          fit: { title: 'Movement tailored to you', desc: 'Home, gym or a walk — you’ll find a form you enjoy.' },
          relationship: { title: 'Healthy relationship with food', desc: 'No bans or orders. You’ll learn to eat mindfully.' },
        },
      },
      how: {
        title: 'How it works',
        stepLabel: 'Step',
        steps: {
          s1: { title: 'Fill out a short form', desc: 'I’ll understand your goals, lifestyle and preferences.' },
          s2: { title: 'Let’s build a plan', desc: 'Tailored training and nutrition without extremes.' },
          s3: { title: 'We act together', desc: 'Ongoing communication and support.' },
        },
      },
      programs: {
        title: 'Choose your program',
        priceSuffix: '/ one‑time',
        detailsCta: 'See details',
        badge: { premium: 'Premium', standard: 'Standard' },
        cards: {
          training: {
            name: 'Individual training',
            subtitle: 'Plan tailored to you',
            desc: 'Full care and support — training, diet, consultations and 1:1 contact.',
            features: {
              f1: 'Training plan tailored to your goal and home/gym equipment',
              f2: 'Individually planned diet with your needs analysis',
              f3: 'Online consultations — video calls or via Telegram',
              f4: 'Progress analysis and plan adjustments during the program',
              f5: 'Option to extend the program for further weeks at a lower price',
            },
          },
          nutrition: {
            name: 'Conscious nutrition',
            subtitle: 'Tasty and simple',
            desc: 'A diet without restrictions — learn ways of eating that last for years.',
            features: {
              f1: 'Balanced nutrition plan with sample meals',
              f2: 'No strict bans — eat what you like in a healthy form',
              f3: 'Sweet snacks included — without guilt',
              f4: 'Ready‑made recipes and shopping lists',
              f5: 'Building lasting nutrition habits',
            },
          },
        },
      },
      blog: {
        title: 'Motivation and knowledge',
        read: 'Read',
        posts: {
          p1: 'How to start without pressure?',
          p2: '5 simple lunches to start with',
          p3: 'Walking — an underrated superpower',
        },
      },
      community: {
        title: 'Join the Yull Fit community',
        desc: 'Support, inspiration and normalcy. Subscribe to the newsletter — zero spam.',
        emailPlaceholder: 'Your email',
        submit: 'Subscribe',
      },
    },
    motivation: {
      hero: {
        titlePrefix: 'Motivation —',
        titleHighlight: 'change begins in pain',
        subtitle: 'There are no shortcuts or miracles. There is a decision — and a road. This text is here to help you stay on that road.',
        ctaNow: 'Act now',
        ctaChoose: 'Choose a program',
      },
      article: {
        h1: 'There are no shortcuts. There are no miracles.',
        p1: 'There is you — and a decision. A decision to get up when others stay in bed. A decision to take one more step, even if yesterday was hard. To stop looking for excuses and start looking for proof that you can.',
        p1b: 'In the silence, where only your breath and sweat remain, real change is born. Not the kind from filters, but the one that changes how you think, walk and breathe. Pain is not an enemy — it is a teacher. A signal that the body and the mind begin to speak the same language.',
        img1Alt: 'Motivation — training and perseverance',
        quote1: '“What hurts today builds you tomorrow. Pain is the price of freedom from excuses.”',
        h2: 'Training is a trance',
        p2a: 'At some point you are no longer training just the body — you are training the mind. Every rep becomes like a breath in meditation: conscious, rhythmic, focused. Fatigue sounds like music you know by heart. You enter a state where you think of nothing else. That is trance.',
        p2b: 'In this state the weight stops being an opponent and becomes a partner. Training becomes your form of therapy — you do not escape life, you learn to feel it more fully. With every movement, you become more yourself.',
        img2Alt: 'Motivation — consistency in action',
        h3: 'The things others will not do',
        p3a: 'Most people want results without the road. Outcome without effort. You do something others cannot — you keep going despite the pain. It is not a punishment. It is a privilege.',
        p3b: 'Every liter of sweat and every “one more rep” is an investment in a version of you that you do not know yet. The one who looks in the mirror and says: “I did not do this because it was easy. I did it because it was worth it.”',
        h4: 'Discipline over motivation',
        p4a: 'Motivation is a wave — it comes and goes. Discipline is the voice: “Do it even if you do not feel like it.” It is a ritual that becomes you. Success is born not in euphoria, but when nobody is watching and you still do the work.',
        li1: 'When quitting tempts you, character is born.',
        li2: 'The biggest step is the one you take when you do not give up.',
        h5: 'Body and mind — one organism',
        p5: 'Training is not only muscles. It is a fight for clarity of thought, calm and confidence. It teaches humility and strength. Over time, you notice that gym strength carries over into life: you handle stress more easily, you stay quiet when others shout, you have the inner calm of a warrior.',
        quote2: '“You do not train against the world. You train to beat yesterday’s version of yourself.”',
        h6: 'One day you will understand',
        p6: 'A day will come when the impossible becomes everyday. The weight that scared you — is just a number. The workout that exhausted you — is a warm‑up. You will understand that meaning was not in the goal but in the road: in failures, stumbles and drops of sweat whispering: “One more time. Today again.”',
        img3Alt: 'Motivation — daily work on yourself',
        h7: 'You vs. You',
        p7: 'Do not compare yourself. Do not race Instagram. This is a race with yourself. Every day you make better decisions. You need applause less and less because you know that what you do makes sense.',
        h8: 'Remember',
        remember1: 'Pain is information, not a sentence.',
        remember2: 'Every day counts — even the hardest one.',
        remember3: 'Discipline stays when motivation is gone.',
        remember4: 'Your body can do more than you think.',
        remember5: 'Training is a conversation with yourself — listen to it.',
        conclusion: 'This is true strength. This is your story. This is YullFit.',
      },
      cta: {
        title: 'Take the first step today',
        desc: 'Choose a program that fits your goal. We will do the rest together — step by step.',
        primary: 'Choose a program',
        secondary: 'See the weekly plan',
      },
      aside: {
        tip1Title: 'Discipline > Motivation',
        tip1Text: 'Plan 3 fixed training times. Block them in your calendar like an important meeting.',
        tip2Title: 'Micro‑steps',
        tip2Text: 'If you have no energy: 10 minutes warm‑up + 2 sets. Start. The rest will follow.',
        tip3Title: 'Streak',
        tip3Text: 'Mark days when you meet 3 goals: water, movement, sleep. 7 days = mini reward.',
      },
    },
  },
  ru: {
    // интерфейс аккаунта
    ui_dashboard: 'Панель',
    ui_journal: 'Дневник',
    ui_training: 'Тренировки',
    ui_nutrition: 'Питание',
    ui_hydration: 'Вода',
    ui_sleep_stress: 'Сон',
    ui_measures_photos: 'Измерения и фото',
    ui_goals_plan: 'Цели и план',
    ui_coach: 'Тренер',
    ui_add_meal: 'Добавить прием пищи',
    ui_water: 'Вода',
    ui_sleep: 'Сон',
    ui_stress: 'Стресс',
    ui_saved: 'Сохранено',
    ui_today: 'Сегодня',
    ui_yesterday: 'Вчера',
    ui_minus7: '−7',
    ui_plus7: '+7',
    ui_edit_today: 'Редактировать запись за сегодня',
    ui_day: 'День',
    nav: {
      brand: 'YULLFIT',
      links: {
        home: 'Главная',
        recipes: 'Рецепты',
        about: 'О себе',
        motivation: 'Мотивация',
        shop: 'Программы',
        collaboration: 'Сотрудничество',
      },
      admin: 'Админ‑панель',
      cta: 'Попробовать бесплатно',
      login: 'Войти',
      signup: 'Зарегистрироваться',
      logout: 'Выйти',
      account: 'Аккаунт',
      language: 'Язык',
      menu: 'Меню',
    },
    hero: {
      title: 'Получите пошаговый план к фигуре мечты',
      subtitle:
        'Хотите вкусно есть и худеть? Выберите программу и двигайтесь к цели.',
      btn: {
        primary: 'Попробовать бесплатно',
        secondary: 'Выбрать курс',
      },
      cardText: 'E‑book’и и консультации — скоро открытие записи.',
    },
    footer: {
      tagline: 'Здоровье, тренировки, диета — контент и продукты с результатом.',
      about: 'О себе',
      contact: 'Контакты',
      privacy: 'Политика конфиденциальности',
    },
    home: {
      tiles: {
        t1: {
          title: 'Тренировки и диета',
          sub: 'Индивидуальные планы, макросы, расписания и прогресс.',
          cta: 'Подробнее →',
        },
        t2: {
          title: 'О себе',
          sub: 'Кто я и как работаю — философия YULLFIT.',
          cta: 'Читать →',
        },
        t3: {
          title: 'Контакты и сотрудничество',
          sub: 'Коммерческие запросы, консультации, медиа.',
          cta: 'Написать →',
        },
      },
      stats: {
        count: '10 000+',
        label: 'Девушек добились результата вместе со мной',
      },
      cta2: {
        title: 'E‑book’и и онлайн‑консультации',
        sub: 'Скоро запуск: нутриционные компендиумы и тренировочные программы с поддержкой 1:1.',
        btn: {
          primary: 'Записаться в список',
          secondary: 'Узнать подход',
        },
      },
      courses: {
        title: 'Открытые курсы и марафоны',
        cta: 'Посмотреть программу',
      },
      aboutIntro: {
        title: 'Давайте познакомимся',
        cta: 'Выбрать курс',
      },
      questions: {
        title: 'Остались вопросы? С радостью помогу!',
        cta: 'Задать вопрос',
      },
      // Added keys
      tilesShort: {
        t1: { title: 'Тренировки', desc: 'Силовые, бег, мобильность — прогресс без перегрузок.' },
        t2: { title: 'Питание', desc: 'Простая, вкусная диета и привычки, которые остаются.' },
        t3: { title: 'Сообщество', desc: 'Поддержка, мотивация и общие челленджи.' },
      },
      programs: {
        title: 'Программы',
        training: {
          title: 'Тренировки',
          b1: 'Силовой план + мобильность',
          b2: '8‑недельный цикл прогрессии',
          b3: 'Поддержка и техника',
        },
        diet: {
          title: 'Диета',
          b1: 'Индивидуальные макросы',
          b2: 'Простые рецепты',
          b3: 'Реальные привычки',
        },
        cta: 'Посмотреть программу',
      },
      about: {
        title: 'Кто я',
        p1: 'Я создала YullFit, чтобы давать простые и эффективные решения: тренировки, питание и поддержку. Без сложных схем.',
        cta: 'Познакомиться',
      },
      finalCta: {
        title: 'Присоединяйтесь к программе YullFit — меняйте тело и образ жизни',
        btnPrimary: 'Записаться',
        btnSecondary: 'Узнать больше',
      },
    },
    languageName: {
      pl: 'Polski',
      en: 'English',
      ru: 'Русский',
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Сотрудничество, медиа и консультации — напишите сообщение.',
      responseTime: 'Обычно отвечаю в течение 24 часов.',
      form: {
        name: 'Имя и фамилия',
        phone: 'Номер телефона',
        message: 'Текст сообщения',
        submit: 'Отправить',
      },
      error: 'Не удалось отправить. Попробуйте ещё раз.',
      channels: {
        email: 'E‑mail',
        instagram: 'Instagram',
        telegram: 'Telegram',
      },
      sent: 'Спасибо! Форма пока в демо‑режиме — здесь подключим бэкенд (например, form action / Resend / Email).',
      disclaimer: 'Я использую ваши данные только для обратной связи. Не передаю их третьим лицам.',
    },
    aboutPage: {
      title: 'Кто я',
      p1: 'Я женщина, которая любит движение. С дорожки и лесных троп я приношу домой медали за шоссейные и горные забеги, а из тренажерного зала — уверенность и спокойствие. Я совмещаю бег с силовыми тренировками, чтобы тело было не только быстрее, но и сильнее, стабильнее и устойчивее к травмам.',
      medalsTitle: 'Медали и старты',
      medalsP1: 'Я регулярно выступаю — от коротких дистанций до полумарафонов. Люблю чувство, когда финишная черта встречается с работой недель и месяцев. Я отношусь к медалям не как к декору, а как к напоминанию, что последовательность побеждает перфекционизм.',
      certsTitle: 'Сертификаты и квалификация',
      certsP1: 'Я прошла специализированные обучения по силовым тренировкам, ОФП и практической диетологии. Это позволяет совмещать научные знания с опытом на практике — от планирования бегового цикла до формирования пищевых привычек.',
      philosophyTitle: 'Философия YullFit',
      philosophyP1: 'Я верю в простые и эффективные решения. Программа должна работать в вашей повседневности, а не наоборот. Сначала фундамент: сон, восстановление, движение, питание. Потом — амбиции и темп. Так строится форма, которая остаётся.',
      quote: 'Лучший план — тот, который вы выполните: последовательно, шаг за шагом.',
      forYouTitle: 'Что я сделаю для вас',
      li1: '• Подберу беговые и силовые тренировки под ваше время и цель.',
      li2: '• Составлю простую, вкусную диету без крайностей и без изнурительного подсчёта.',
      li3: '• Спланирую прогрессию: объём, интенсивность и восстановление — без перетренированности.',
      li4: '• Проведу вас 1:1 или в группе с чёткими задачами и поддержкой.',
      li5: '• Объясню «почему», чтобы вы понимали свои тренировки и были самостоятельны.',
      ctaPrograms: 'Смотреть программы',
      ctaContact: 'Написать мне',
      imageAlt: 'Тренер YullFit',
    },
    trainingDiet: {
      title: 'Тренировки и диета',
      intro: 'Индивидуальный подход: планы тренировок, макро, консультации и мониторинг прогресса. Скоро личный кабинет.',
      cards: {
        training: { title: 'Планы тренировок', desc: 'Сплит/FBW, прогрессия нагрузок, техника, мобильность.' },
        diet: { title: 'Диета и макро', desc: 'Сушка, recomposition, здоровые привычки, гибкость.' },
      },
    },
    trainingDietPage: {
      heroTitle: 'Тренировки и питание — без крайностей, с реальным результатом',
      heroSubtitle: 'Простая система, которая работает. План под вашу жизнь, вкусная еда и поддержка 1:1.',
      ctaTrain: 'Индивидуальные тренировки',
      ctaDiet: 'Осознанное питание',
      statClients: 'Сотни подопечных',
      statSupport: 'Эмпатичная поддержка',
      forWhomTitle: 'Для кого эта программа?',
      forWhom: {
        i1: { title: 'Спокойно', desc: 'Начать без давления и ограничений' },
        i2: { title: 'Дом или зал', desc: 'План работает в любых условиях' },
        i3: { title: 'Здоровые отношения с едой', desc: 'Без запретов — осознанный выбор' },
      },
      whatYouGetTitle: 'Что вы получите',
      whatYouGet: [
        'План тренировок под цель и время',
        'Рацион с простыми и вкусными блюдами',
        'Постоянная связь в Telegram и быстрые правки плана',
        'Привычки: вода, сон, движение — без крайностей',
      ],
      weeklyPlanTitle: 'Недельный план (пример)',
      weekly: {
        mon: { d: 'Понедельник', p: 'Тренировка всего тела 30–40 мин + прогулка' },
        tue: { d: 'Вторник', p: 'Лёгкий день: мобильность + 8–10k шагов' },
        wed: { d: 'Среда', p: 'Силовая тренировка верх 30 мин' },
        thu: { d: 'Четверг', p: 'Осознанное питание: готовые рецепты + список покупок' },
        fri: { d: 'Пятница', p: 'Силовая тренировка низ 30–40 мин' },
        sat: { d: 'Суббота', p: 'Активное восстановление: велосипед/прогулка' },
        sun: { d: 'Воскресенье', p: 'Отдых, планирование недели' },
      },
      mealsTitle: 'Примеры блюд',
      meals: {
        salad: { name: 'Салат', note: 'Лёгкий и сытный', alt: 'Фото салата' },
        lunch: { name: 'Полезный обед', note: 'Просто и быстро', alt: 'Полезный обед' },
        sweets: { name: 'Полезные сладости', note: 'Сладкое без чувства вины', alt: 'Полезные сладости' },
      },
      pricingTitle: 'Цены и сравнение',
      onceSuffix: '/ разово',
      chooseProgram: 'Выбрать программу',
      faqTitle: 'FAQ',
      faq: {
        q1: { q: 'Нужен ли абонемент в зал?', a: 'Нет. Я подстрою план под дом, улицу или зал.' },
        q2: { q: 'Диета строгая?', a: 'Нет. Учимся осознанному питанию и гибким заменам.' },
        q3: { q: 'Как держим связь?', a: 'Через Telegram — быстрое сопровождение и правки плана.' },
      },
      finalTitle: 'Сделайте первый шаг — сегодня',
      finalDesc: 'Выберите программу. Остальное пройдём вместе — шаг за шагом.',
    },
    orderForm: {
      title: 'Заказать программу',
      subtitle: 'Отправьте заявку — свяжусь с вами в этот же день.',
      name: 'Имя и фамилия *',
      phone: 'Телефон *',
      email: 'E‑mail (необязательно)',
      message: 'Сообщение (необязательно)',
      placeholderName: 'Иван Иванов',
      placeholderPhone: '+7 900 000 00 00',
      placeholderEmail: 'you@email.com',
      placeholderMessage: 'Цели, травмы, предпочтения…',
      sending: 'Отправка...',
      submit: 'Отправить заявку',
      success: 'Спасибо! Я скоро свяжусь с вами.',
      errorName: 'Укажите имя и фамилию.',
      errorPhone: 'Укажите корректный номер телефона.',
      errorGeneric: 'Ошибка отправки',
    },
    trialModal: {
      title: 'Бесплатный пробный доступ',
      desc: 'Оставьте данные, и мы пришлём пример тренировки и плана питания.',
      fields: {
        email: 'Email',
        name: 'Имя',
      },
      actions: {
        submit: 'Отправить',
        cancel: 'Отмена',
      },
      alert: 'Спасибо! Демо‑версия — позже подключим бэкенд.',
    },
    landing: {
      hero: {
        title: 'Yull Fit — ваш путь к здоровью и энергии',
        subtitle: 'Реальные результаты без крайностей. Тренировки, питание и поддержка — в одном месте.',
        primaryCta: 'Начать сейчас',
        secondaryCta: 'Узнать больше',
        offerCta: 'Предложение',
        stat1: 'Сотни довольных подопечных',
        stat2: 'Эмпатичный подход',
      },
      why: {
        title: 'Почему Yull Fit?',
        items: {
          simplicity: { title: 'Просто и эффективно', desc: 'Никаких крайностей. Маленькие шаги, складывающиеся в большой результат.' },
          fit: { title: 'Движение под вас', desc: 'Дом, зал или прогулка — найдёте формат, который понравится.' },
          relationship: { title: 'Здоровые отношения с едой', desc: 'Без запретов и приказов. Вы научитесь осознанному питанию.' },
        },
      },
      how: {
        title: 'Как это работает',
        stepLabel: 'Шаг',
        steps: {
          s1: { title: 'Заполните краткую анкету', desc: 'Я пойму ваши цели, стиль жизни и предпочтения.' },
          s2: { title: 'Составим план', desc: 'Тренировки и питание без крайностей, под вас.' },
          s3: { title: 'Действуем вместе', desc: 'Постоянная коммуникация и поддержка.' },
        },
      },
      programs: {
        title: 'Выберите свою программу',
        priceSuffix: '/ разово',
        detailsCta: 'Смотреть детали',
        badge: { premium: 'Премиум', standard: 'Стандарт' },
        cards: {
          training: {
            name: 'Индивидуальные тренировки',
            subtitle: 'План под вас',
            desc: 'Полное сопровождение — тренировки, питание, консультации и контакт 1:1.',
            features: {
              f1: 'План под цель и доступное оборудование дома или в зале',
              f2: 'Индивидуально составленная диета с анализом ваших потребностей',
              f3: 'Онлайн‑консультации — звонки или Telegram',
              f4: 'Анализ прогресса и корректировки плана в процессе',
              f5: 'Возможность продления программы на следующие недели по сниженной цене',
            },
          },
          nutrition: {
            name: 'Осознанное питание',
            subtitle: 'Вкусно и просто',
            desc: 'Диета без жёстких ограничений — способы питания, которые остаются надолго.',
            features: {
              f1: 'Сбалансированный план питания с примерами блюд',
              f2: 'Без запретов — ешьте любимое в здоровой форме',
              f3: 'Сладкие перекусы в плане — без чувства вины',
              f4: 'Готовые рецепты и списки покупок',
              f5: 'Формирование устойчивых пищевых привычек',
            },
          },
        },
      },
      blog: {
        title: 'Мотивация и знания',
        read: 'Читать',
        posts: {
          p1: 'Как начать без давления?',
          p2: '5 простых обедов для старта',
          p3: 'Прогулка — недооценённая суперсила',
        },
      },
      community: {
        title: 'Присоединяйтесь к сообществу Yull Fit',
        desc: 'Поддержка, вдохновение и нормальность. Подпишитесь на рассылку — никакого спама.',
        emailPlaceholder: 'Ваш email',
        submit: 'Подписаться',
      },
    },
    motivation: {
      hero: {
        titlePrefix: 'Мотивация —',
        titleHighlight: 'изменение начинается в боли',
        subtitle: 'Нет ни сокращений, ни чудес. Есть решение — и путь. Этот текст поможет вам удержаться на этом пути.',
        ctaNow: 'Действуй сейчас',
        ctaChoose: 'Выбрать программу',
      },
      article: {
        h1: 'Нет сокращений. Нет чудес.',
        p1: 'Есть вы — и решение. Решение встать, когда другие остаются в постели. Решение сделать ещё один шаг, даже если вчера было тяжело. Не искать оправданий, а искать доказательства, что вы сможете.',
        p1b: 'В тишине, где остаются только ваш дыхание и пот, рождается настоящая перемена. Не та, что на фильтрах, а та, что меняет то, как вы думаете, ходите и дышите. Боль — не враг, это учитель. Сигнал, что тело и голова начинают говорить на одном языке.',
        img1Alt: 'Мотивация — тренировки и настойчивость',
        quote1: '«То, что сегодня болит, завтра строит. Боль — цена свободы от оправданий.»',
        h2: 'Тренировка — это транс',
        p2a: 'В какой‑то момент вы тренируете уже не только тело — вы тренируете ум. Каждое повторение как вдох в медитации: осознанный, ритмичный, сосредоточенный. Усталость звучит как музыка, которую вы знаете наизусть. Вы входите в состояние, где ни о чём больше не думаете. Это транс.',
        p2b: 'В этом состоянии вес перестаёт быть противником и становится партнёром. Тренировка становится вашей терапией — вы не убегаете от жизни, а учитесь чувствовать её глубже. С каждым движением вы становитесь больше собой.',
        img2Alt: 'Мотивация — последовательность в действиях',
        h3: 'То, чего другие не сделают',
        p3a: 'Большинство хотят результата без пути. Итога без усилий. Вы делаете то, что другим не под силу — идёте, несмотря на боль. Это не наказание. Это привилегия.',
        p3b: 'Каждый литр пота и каждое «ещё одно повторение» — инвестиция в версию себя, которую вы ещё не знаете. Ту, что смотрит в зеркало и говорит: «Я сделала это не потому, что было легко. Я сделала это, потому что оно того стоило».',
        h4: 'Дисциплина важнее мотивации',
        p4a: 'Мотивация — это волна: приходит и уходит. Дисциплина — голос: «Сделай, даже если не хочется». Это ритуал, который становится вами. Успех рождается не в эйфории, а тогда, когда никто не смотрит, а вы всё равно делаете своё.',
        li1: 'Когда тянет сдаться — рождается характер.',
        li2: 'Самый большой шаг — тот, который вы делаете, когда не сдаётесь.',
        h5: 'Тело и ум — один организм',
        p5: 'Тренировка — это не только мышцы. Это борьба за ясность мысли, спокойствие и уверенность. Она учит смирению и силе. Со временем замечаешь, что сила из зала переносится в жизнь: легче переносишь стресс, молчишь, когда другие кричат, у тебя есть внутреннее спокойствие воина.',
        quote2: '«Ты тренируешься не против мира. Ты тренируешься, чтобы победить вчерашнюю версию себя.»',
        h6: 'Однажды ты поймёшь',
        p6: 'Придёт день, когда невозможное станет ежедневностью. Вес, который пугал, — это всего лишь цифра. Тренировка, которая изматывала, — это разминка. Ты поймёшь, что смысл был не в цели, а в пути: в поражениях, спотыканиях и каплях пота, шепчущих: «Ещё раз. Ещё сегодня».',
        img3Alt: 'Мотивация — ежедневная работа над собой',
        h7: 'Ты против себя',
        p7: 'Не сравнивай себя. Не соревнуйся с Instagram. Это гонка с самим собой. Каждый день ты принимаешь лучшие решения. Тебе всё меньше нужен аплодисмент, потому что ты знаешь: то, что ты делаешь, имеет смысл.',
        h8: 'Помни',
        remember1: 'Боль — это информация, а не приговор.',
        remember2: 'Каждый день важен — даже самый трудный.',
        remember3: 'Дисциплина остаётся, когда мотивация исчезает.',
        remember4: 'Твоё тело умеет больше, чем ты думаешь.',
        remember5: 'Тренировка — это разговор с собой — слушай его.',
        conclusion: 'Это настоящая сила. Это твоя история. Это YullFit.',
      },
      cta: {
        title: 'Сделай первый шаг уже сегодня',
        desc: 'Выбери программу под свою цель. Остальное сделаем вместе — шаг за шагом.',
        primary: 'Выбрать программу',
        secondary: 'Посмотреть недельный план',
      },
      aside: {
        tip1Title: 'Дисциплина > Мотивация',
        tip1Text: 'Запланируй 3 фиксированных времени тренировки. Блокируй их в календаре как важную встречу.',
        tip2Title: 'Микро‑шаги',
        tip2Text: 'Если нет сил: 10 минут разминки + 2 подхода. Начни. Остальное придёт.',
        tip3Title: 'Серия',
        tip3Text: 'Отмечай дни, когда выполняешь 3 цели: вода, движение, сон. 7 дней = мини‑награда.',
      },
    },
  },
};

function detectInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'pl';
  // 1) URL query param takes precedence (e.g., /modules/1?lang=ru)
  try {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get('lang');
    if (q === 'pl' || q === 'en' || q === 'ru') return q;
  } catch { }
  // 2) Cookie set by previous selection
  try {
    const cookie = document.cookie
      .split(';')
      .map((c) => c.trim())
      .find((c) => c.startsWith('lang='));
    const cv = cookie?.split('=')[1];
    if (cv === 'pl' || cv === 'en' || cv === 'ru') return cv as SupportedLanguage;
  } catch { }
  // 3) Local storage fallback
  try {
    const stored = window.localStorage.getItem('lang');
    if (stored === 'pl' || stored === 'en' || stored === 'ru') return stored as SupportedLanguage;
  } catch { }
  // 4) Navigator language as last resort
  const nav = typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : 'pl';
  if (nav.startsWith('pl')) return 'pl';
  if (nav.startsWith('ru')) return 'ru';
  return 'en';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SupportedLanguage>(detectInitialLanguage);

  useEffect(() => {
    try {
      window.localStorage.setItem('lang', lang);
      // Best-effort cookie for potential server consumption later
      document.cookie = `lang=${lang}; path=/; max-age=${60 * 60 * 24 * 365}`;
    } catch { }
    // Keep <html lang> in sync
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((l: SupportedLanguage) => {
    setLangState(l);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const val = getFromObjectByPath(dictionaries[lang], key);
      if (typeof val === 'string') return val;
      // fallback: try English, then key
      const fallbackEn = getFromObjectByPath(dictionaries.en, key);
      return typeof fallbackEn === 'string' ? fallbackEn : key;
    },
    [lang]
  );

  const tv = useCallback(
    <T,>(key: string): T | undefined => {
      const segments = key.split('.') as string[];
      // primary lang lookup
      let cur: unknown = dictionaries[lang] as TranslationDictionary;
      for (const seg of segments) {
        if (cur == null || typeof cur !== 'object') { cur = undefined; break; }
        cur = (cur as Record<string, unknown>)[seg];
      }
      if (cur !== undefined) return cur as T;
      // fallback EN
      let curEn: unknown = dictionaries.en as TranslationDictionary;
      for (const seg of segments) {
        if (curEn == null || typeof curEn !== 'object') { curEn = undefined; break; }
        curEn = (curEn as Record<string, unknown>)[seg];
      }
      return curEn as T | undefined;
    },
    [lang]
  );

  const value = useMemo<I18nContextValue>(() => ({ lang, setLang, t, tv }), [lang, setLang, t, tv]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within <I18nProvider>');
  return ctx;
}

export function languageLabel(lang: SupportedLanguage): string {
  const name = getFromObjectByPath(dictionaries.en, `languageName.${lang}`);
  return typeof name === 'string' ? name : lang.toUpperCase();
}


