import type { LandingLang } from './landing-locale';

export type LandingHeroServiceTile = { title: string; desc: string };
export type LandingForWhoCard = { title: string; desc: string };
export type LandingHelpService = { title: string; desc: string };
export type LandingStep = { title: string; desc: string };
export type LandingPackage = {
  name: string;
  price: string;
  unit: string;
  items: [string, string, string];
  cta: string;
};
export type LandingFaqItem = { q: string; a: string };

export type LandingCopy = {
  nav: { pricing: string; book: string };
  hero: {
    localBadge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    serviceTiles: [LandingHeroServiceTile, LandingHeroServiceTile, LandingHeroServiceTile];
  };
  forWho: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    cards: [LandingForWhoCard, LandingForWhoCard, LandingForWhoCard, LandingForWhoCard];
  };
  help: {
    sectionLabel: string;
    sectionTitle: string;
    services: [
      LandingHelpService,
      LandingHelpService,
      LandingHelpService,
      LandingHelpService,
      LandingHelpService,
      LandingHelpService,
    ];
    closing: string;
    cta: string;
  };
  about: {
    eyebrow: string;
    sectionTitle: string;
    body: string[];
    highlights: [string, string, string];
  };
  steps: { sectionLabel: string; sectionTitle: string; items: [LandingStep, LandingStep, LandingStep] };
  packages: {
    sectionLabel: string;
    sectionTitle: string;
    subtitle: string;
    personalTitle: string;
    singleSession: { label: string; price: string; note: string };
    subscriptionsLabel: string;
    validityNote: string;
    badge: string;
    inclusions: [string, string, string];
    pair: {
      title: string;
      slogan: string;
      tagline: string;
      singleSession: { label: string; price: string; note: string };
      subscriptionsLabel: string;
      validityNote: string;
      packs: [LandingPackage, LandingPackage, LandingPackage];
    };
    group: { title: string; note: string };
    rules: { title: string; items: [string, string, string, string] };
    priceNote: string;
    packs: [LandingPackage, LandingPackage, LandingPackage];
  };
  faq: { sectionLabel: string; sectionTitle: string; items: LandingFaqItem[] };
  contact: {
    sectionTitle: string;
    body: string;
    reassurance: string;
    labelName: string;
    labelEmail: string;
    labelMessage: string;
    placeholderName: string;
    placeholderEmail: string;
    placeholderMessage: string;
    submit: string;
    quickTitle: string;
    location: string;
    schedule: string;
  };
  footer: string;
  altHero: string;
  altPortrait: string;
};

const pl: LandingCopy = {
  nav: { pricing: 'Cennik', book: 'Umów konsultację' },
  hero: {
    localBadge: 'Trening • sylwetka • zdrowe nawyki',
    title: 'Zacznij ćwiczyć spokojnie.\nZ planem, który naprawdę da się utrzymać.',
    subtitle:
      'Pomagam kobietom wrócić do formy, zbudować regularność i poukładać jedzenie bez presji, skrajnych diet i chaosu. Trening, odżywianie i wsparcie dopasowane do Twojego życia — nie odwrotnie.',
    ctaPrimary: 'Umów konsultację',
    ctaSecondary: 'Zobacz, jak mogę pomóc',
    serviceTiles: [
      {
        title: 'Trening personalny',
        desc: 'Indywidualna praca nad techniką, siłą i sylwetką.',
      },
      {
        title: 'Treningi par',
        desc: 'Ćwiczcie we dwoje — ze wspólnym planem i wzajemnym wsparciem.',
      },
      {
        title: 'Plan żywieniowy',
        desc: 'Proste zasady jedzenia dopasowane do codzienności.',
      },
    ],
  },
  forWho: {
    sectionLabel: 'Dopasowanie',
    sectionTitle: 'Dla kogo jest YullFit?',
    sectionSubtitle:
      'Dla kobiet, które chcą zacząć ćwiczyć albo wrócić do regularności — bez presji, chaosu i planu oderwanego od życia.',
    cards: [
      {
        title: 'Dla początkujących',
        desc: 'Zaczynamy od podstaw: techniki, prostego planu i tempa, które pozwala wejść w trening bez stresu.',
      },
      {
        title: 'Dla zapracowanych',
        desc: 'Dopasujemy trening i nawyki do Twojego grafiku, zamiast wymagać idealnego tygodnia.',
      },
      {
        title: 'Dla osób, które wolą ćwiczyć z kimś',
        desc: 'Możesz trenować indywidualnie, we dwoje albo w małej grupie — z większą motywacją, wsparciem i regularnością.',
      },
      {
        title: 'Dla kobiet bez presji na ideał',
        desc: 'Pracujemy nad siłą, energią i sylwetką bez porównywania się do innych i bez pogoni za perfekcją.',
      },
    ],
  },
  help: {
    sectionLabel: 'Oferta',
    sectionTitle: 'Jak mogę Ci pomóc?',
    services: [
      {
        title: 'Trening personalny',
        desc: 'Ćwiczenia dopasowane do Twojego poziomu, celu i możliwości.',
      },
      {
        title: 'Zajęcia grupowe',
        desc: 'Kameralny trening dla kobiet — z energią grupy. Terminy ustalamy indywidualnie.',
      },
      {
        title: 'Plan żywieniowy',
        desc: 'Proste zasady jedzenia na co dzień — bez restrykcyjnych list i zakazów.',
      },
      {
        title: 'Zdrowe nawyki',
        desc: 'Małe zmiany, które realnie pasują do Twojego życia.',
      },
      {
        title: 'Treningi par',
        desc: 'Wspólne sesje we dwoje — ten sam plan, wzajemne wsparcie i osobny cennik.',
      },
      {
        title: 'Wsparcie motywacyjne',
        desc: 'Pomoc w utrzymaniu rytmu, kiedy brakuje energii, czasu albo pewności.',
      },
    ],
    closing: 'Najlepiej dobrać formę współpracy po krótkiej rozmowie.',
    cta: 'Umów rozmowę',
  },
  about: {
    eyebrow: 'Poznaj prowadzącą',
    sectionTitle: 'Kilka słów o Yulii',
    body: [
      'Jestem trenerką personalną, ale sport jest częścią mojego życia od wielu lat. ❤️',
      'Zaczęłam od biegania, które trenowałam zawodowo. To właśnie sport nauczył mnie wytrwałości, dyscypliny i pokazał, jak wiele możemy osiągnąć dzięki regularnej pracy.',
      'Dziś chcę dzielić się tą pasją z innymi. Moim celem jest nie tylko prowadzić treningi, ale sprawić, żeby ludzie pokochali ruch i zobaczyli, jak dobrze mogą czuć się w swoim ciele.',
      'Bycie trenerką to dla mnie nie tylko zawód. To moja pasja i sposób na życie. 💪❤️',
    ],
    highlights: ['spokojny start', 'realny plan', 'trening na Cyprze'],
  },
  steps: {
    sectionLabel: 'Pierwszy krok',
    sectionTitle: 'Jak wygląda start?',
    items: [
      { title: 'Krótka rozmowa', desc: 'Mówisz, czego potrzebujesz, jaki masz cel i jak wygląda Twój tydzień.' },
      { title: 'Dobór współpracy', desc: 'Ustalamy, czy lepszy będzie trening personalny, para, grupa, dieta albo miks.' },
      { title: 'Pierwszy plan', desc: 'Zaczynamy od prostych kroków, które możesz realnie utrzymać.' },
    ],
  },
  packages: {
    sectionLabel: 'Bez presji. Bez skrajnych diet. Bez chaosu.',
    sectionTitle: 'Treningi personalne i grupowe',
    subtitle: 'Dla kobiet i par — na Cyprze.',
    personalTitle: 'Trening personalny',
    singleSession: { label: 'Jedna sesja', price: '25 €', note: 'Bez karnetu — jedno spotkanie, żeby sprawdzić, jak pracujemy.' },
    subscriptionsLabel: 'Karnety',
    validityNote: 'Karnet ważny 1 miesiąc od dnia zakupu.',
    badge: 'często wybierany',
    inclusions: [
      'Program żywieniowy dopasowany do Twoich celów',
      'Wsparcie online poza treningami',
      'Konsultacje dotyczące ciała i zdrowia',
    ],
    pair: {
      title: 'Treningi par',
      slogan: 'Trenujcie razem — osiągajcie więcej.',
      tagline: 'Trenujcie razem i wspierajcie się nawzajem na drodze do swoich celów.',
      singleSession: { label: 'Jedna sesja', price: '40 €', note: 'Jedno spotkanie we dwoje, bez zobowiązania na cały miesiąc.' },
      subscriptionsLabel: 'Karnety',
      validityNote: 'Karnet ważny 1 miesiąc od dnia zakupu.',
      packs: [
        {
          name: '4 treningi',
          price: '140 €',
          unit: '35 € / trening',
          items: [
            'Spokojny start we dwoje',
            'Wspólny plan i wzajemne tempo',
            'Plan żywieniowy i wsparcie online',
          ],
          cta: 'Zapytaj o szczegóły',
        },
        {
          name: '8 treningów',
          price: '280 €',
          unit: '35 € / trening',
          items: [
            'Regularny miesiąc razem',
            'Łatwiej utrzymać rytm we dwoje',
            'Plan żywieniowy i wsparcie online',
          ],
          cta: 'Umów konsultację',
        },
        {
          name: '12 treningów',
          price: '420 €',
          unit: '35 € / trening',
          items: [
            'Najwięcej wspólnych sesji',
            'Stała praca przez cały miesiąc',
            'Plan żywieniowy i wsparcie online',
          ],
          cta: 'Zapytaj o szczegóły',
        },
      ],
    },
    group: {
      title: 'Treningi grupowe',
      note: 'Kameralne zajęcia dla kobiet — terminy ustalamy indywidualnie po krótkiej rozmowie. Treningi par mają osobny cennik powyżej.',
    },
    rules: {
      title: 'Zasady odwoływania treningów',
      items: [
        'Odwołanie rezerwacji możliwe minimum **12 godzin** przed planowanym treningiem.',
        'Karnet jest **imienny** i nie może być przekazany osobom trzecim.',
        'Termin ważności karnetu zaczyna się od daty zakupu. Przedłużenie możliwe tylko przy **odwołaniu treningu z mojej strony**.',
        'Niestawienie się albo odwołanie bez wcześniejszego powiadomienia oznacza **odjęcie zajęć z karnetu** albo opłatę za jednorazowy trening.',
      ],
    },
    priceNote: 'Nie wiesz, który karnet wybrać? Napisz — dobierzemy formę współpracy po konsultacji.',
    packs: [
      {
        name: '4 treningi',
        price: '85 €',
        unit: 'ok. 21 € / trening',
        items: [
          'Dobry start bez dużego karnetu',
          'Indywidualna praca nad techniką',
          'Plan żywieniowy i wsparcie online',
        ],
        cta: 'Zapytaj o szczegóły',
      },
      {
        name: '8 treningów',
        price: '165 €',
        unit: 'ok. 21 € / trening',
        items: [
          'Regularny rytm przez cały miesiąc',
          'Więcej czasu na realne zmiany',
          'Plan żywieniowy i wsparcie online',
        ],
        cta: 'Umów konsultację',
      },
      {
        name: '12 treningów',
        price: '250 €',
        unit: 'ok. 21 € / trening',
        items: [
          'Najwięcej sesji w karnecie',
          'Stała praca nad siłą i nawykami',
          'Plan żywieniowy i wsparcie online',
        ],
        cta: 'Zapytaj o szczegóły',
      },
    ],
  },
  faq: {
    sectionLabel: '',
    sectionTitle: 'Pytania',
    items: [
      {
        q: 'Czy muszę mieć doświadczenie?',
        a: 'Nie. Możemy zacząć od podstaw: techniki, tempa i prostego planu.',
      },
      {
        q: 'Czy dieta będzie restrykcyjna?',
        a: 'Nie. Chodzi o zasady, które da się utrzymać na co dzień, a nie krótką rewolucję.',
      },
      {
        q: 'Czy można trenować we dwoje albo grupowo?',
        a: 'Tak. Treningi par mają stały cennik. Kameralne zajęcia grupowe dla kobiet ustalamy indywidualnie.',
      },
      {
        q: 'Czy współpraca odbywa się na Cyprze?',
        a: 'Tak, głównie lokalnie na Cyprze. Szczegóły miejsca i terminów ustalamy indywidualnie.',
      },
      {
        q: 'Jak odwołać trening?',
        a: 'Rezerwację można odwołać najpóźniej 12 godzin wcześniej. Karnet jest imienny. Spóźnione odwołanie albo nieobecność odejmuje zajęcia z karnetu albo oznacza opłatę za jednorazowy trening. Przedłużenie karnetu tylko wtedy, gdy to ja odwołam zajęcia.',
      },
    ],
  },
  contact: {
    sectionTitle: 'Zrób pierwszy krok',
    body: 'Nie musisz wiedzieć, jaki pakiet wybrać. Napisz do mnie, a podczas krótkiej rozmowy dobierzemy najlepszy sposób rozpoczęcia.',
    reassurance: '',
    labelName: 'Imię',
    labelEmail: 'E-mail',
    labelMessage: 'Wiadomość',
    placeholderName: 'Twoje imię',
    placeholderEmail: 'twoj@email.pl',
    placeholderMessage: 'Napisz krótko, czego szukasz i kiedy możesz porozmawiać...',
    submit: 'Wyślij wiadomość',
    quickTitle: 'Kontakt',
    location: 'Cypr',
    schedule: 'Konsultacje po wcześniejszym umówieniu',
  },
  footer: '© 2026 YullFit — trening, dieta i zdrowe nawyki na Cyprze.',
  altHero: 'Yuliia — personal trainer YullFit',
  altPortrait: 'Yuliia — YullFit',
};

const en: LandingCopy = {
  nav: { pricing: 'Pricing', book: 'Book a consultation' },
  hero: {
    localBadge: 'Training • shape • healthy habits',
    title: 'Start training calmly.\nWith a plan you can actually stick to.',
    subtitle:
      'I help women get back in shape, build consistency, and organise how they eat—without pressure, crash diets, or chaos. Training, nutrition, and support that fit your life—not the other way around.',
    ctaPrimary: 'Book a consultation',
    ctaSecondary: 'See how I can help',
    serviceTiles: [
      {
        title: 'Personal training',
        desc: 'One-to-one work on technique, strength, and shape.',
      },
      {
        title: 'Pair training',
        desc: 'Train as a couple — with a shared plan and support for each other.',
      },
      {
        title: 'Nutrition plan',
        desc: 'Simple eating habits tailored to everyday life.',
      },
    ],
  },
  forWho: {
    sectionLabel: 'A good fit',
    sectionTitle: 'Who is YullFit for?',
    sectionSubtitle:
      'For women who want to start training or get back into a routine—without pressure, chaos, or a plan cut off from real life.',
    cards: [
      {
        title: 'Complete beginners',
        desc: 'We start with the basics: technique, a simple plan, and a pace that helps you get into training without stress.',
      },
      {
        title: 'Busy people',
        desc: 'We fit training and habits around your schedule instead of asking for a perfect week.',
      },
      {
        title: 'If you prefer training with someone',
        desc: 'Train one-to-one, as a couple, or in a small group—with more motivation, support, and consistency.',
      },
      {
        title: 'Women without pressure to be “perfect”',
        desc: 'We work on strength, energy, and shape without comparing you to others or chasing perfection.',
      },
    ],
  },
  help: {
    sectionLabel: 'What I offer',
    sectionTitle: 'How can I help you?',
    services: [
      {
        title: 'Personal training',
        desc: 'Sessions matched to your level, goal and what your body can handle right now.',
      },
      {
        title: 'Group classes',
        desc: 'Training in a small women’s group — with energy from others. Dates are agreed individually.',
      },
      {
        title: 'Nutrition plan',
        desc: 'Simple everyday eating — without harsh lists of bans.',
      },
      {
        title: 'Healthy habits',
        desc: 'Small changes that still fit your real routine.',
      },
      {
        title: 'Pair training',
        desc: 'Sessions for two — a shared plan, mutual support, and a separate price list.',
      },
      {
        title: 'Motivational support',
        desc: 'Gentle help when energy, time or confidence runs low.',
      },
    ],
    closing: 'The best format is usually clear after a short conversation.',
    cta: 'Book a chat',
  },
  about: {
    eyebrow: 'Meet your coach',
    sectionTitle: 'A few words about Yuliia',
    body: [
      'I’m a personal trainer, but sport has been part of my life for many years. ❤️',
      'I started with running, which I trained professionally. Sport taught me perseverance and discipline — and showed me how much we can achieve through consistent work.',
      'Today I want to share that passion with others. My goal is not only to lead sessions, but to help people fall in love with movement and see how good they can feel in their own body.',
      'Being a trainer is not just a job for me. It is my passion and a way of life. 💪❤️',
    ],
    highlights: ['a calm start', 'a realistic plan', 'training in Cyprus'],
  },
  steps: {
    sectionLabel: 'First step',
    sectionTitle: 'What does getting started look like?',
    items: [
      { title: 'A short chat', desc: 'You share what you need, your goal and what a typical week looks like.' },
      { title: 'Choosing how we work', desc: 'We decide whether personal training, pair sessions, a group, nutrition or a mix fits best.' },
      { title: 'A first plan', desc: 'We begin with simple steps you can honestly keep up with.' },
    ],
  },
  packages: {
    sectionLabel: 'No pressure. No crash diets. No chaos.',
    sectionTitle: 'Personal and group training',
    subtitle: 'For women and couples — in Cyprus.',
    personalTitle: 'Personal training',
    singleSession: { label: 'Single session', price: '25 €', note: 'No pass needed — one session to see how we work together.' },
    subscriptionsLabel: 'Passes',
    validityNote: 'Valid for 1 month from the date of purchase.',
    badge: 'often chosen',
    inclusions: [
      'Nutrition plan tailored to your goals',
      'Online support outside training sessions',
      'Consultations on body and health questions',
    ],
    pair: {
      title: 'Pair training',
      slogan: 'Train together — achieve more.',
      tagline: 'Train together and support each other on the way to your goals.',
      singleSession: { label: 'Single session', price: '40 €', note: 'One session as a couple, without a month-long commitment.' },
      subscriptionsLabel: 'Passes',
      validityNote: 'Valid for 1 month from the date of purchase.',
      packs: [
        {
          name: '4 sessions',
          price: '140 €',
          unit: '35 € / session',
          items: [
            'An easy start as a couple',
            'A shared plan and pace',
            'Nutrition plan and online support',
          ],
          cta: 'Ask for details',
        },
        {
          name: '8 sessions',
          price: '280 €',
          unit: '35 € / session',
          items: [
            'A regular month together',
            'Easier to stay consistent as two',
            'Nutrition plan and online support',
          ],
          cta: 'Book a consultation',
        },
        {
          name: '12 sessions',
          price: '420 €',
          unit: '35 € / session',
          items: [
            'The most sessions together',
            'Steady work across the whole month',
            'Nutrition plan and online support',
          ],
          cta: 'Ask for details',
        },
      ],
    },
    group: {
      title: 'Group training',
      note: 'Small-group sessions for women — schedule agreed after a short chat. Pair training has its own prices above.',
    },
    rules: {
      title: 'Training cancellation rules',
      items: [
        'You can cancel a booking at least **12 hours** before the scheduled session.',
        'A pass is **personal** and cannot be transferred to anyone else.',
        'The pass validity period starts from the purchase date. It can be extended only if **I cancel the session**.',
        'A no-show or a cancellation without prior notice means the **session is deducted** from the pass, or a single-session fee is charged.',
      ],
    },
    priceNote: 'Not sure which pass fits? Message me — we will choose the best option after a consultation.',
    packs: [
      {
        name: '4 sessions',
        price: '85 €',
        unit: 'about 21 € / session',
        items: [
          'A gentle start without a big pass',
          'One-to-one work on technique',
          'Nutrition plan and online support',
        ],
        cta: 'Ask for details',
      },
      {
        name: '8 sessions',
        price: '165 €',
        unit: 'about 21 € / session',
        items: [
          'A regular rhythm for the month',
          'More time for real change',
          'Nutrition plan and online support',
        ],
        cta: 'Book a consultation',
      },
      {
        name: '12 sessions',
        price: '250 €',
        unit: 'about 21 € / session',
        items: [
          'The most sessions in the pass',
          'Steady work on strength and habits',
          'Nutrition plan and online support',
        ],
        cta: 'Ask for details',
      },
    ],
  },
  faq: {
    sectionLabel: '',
    sectionTitle: 'Questions',
    items: [
      {
        q: 'Do I need experience?',
        a: 'No. We can start from the basics: technique, pace and a simple plan.',
      },
      {
        q: 'Will the diet be very strict?',
        a: 'No. It is about rules you can live with every day — not a short, harsh reset.',
      },
      {
        q: 'Can I train as a couple or in a group?',
        a: 'Yes. Pair training has a set price list. Small group classes for women are arranged individually.',
      },
      {
        q: 'Is this based in Cyprus?',
        a: 'Yes — mainly in person in Cyprus. Location and times are agreed individually.',
      },
      {
        q: 'How do I cancel a session?',
        a: 'You can cancel up to 12 hours before the session. Passes are personal. A late cancellation or a no-show deducts a session from the pass, or a single-session fee applies. A pass can be extended only if I cancel the session.',
      },
    ],
  },
  contact: {
    sectionTitle: 'Take the first step',
    body: "You don't need to know which option to pick. Message me and in a short call we will find the best way for you to begin.",
    reassurance: '',
    labelName: 'Name',
    labelEmail: 'Email',
    labelMessage: 'Message',
    placeholderName: 'Your name',
    placeholderEmail: 'your@email.com',
    placeholderMessage: 'In a few words: what you are looking for and when you can talk...',
    submit: 'Send message',
    quickTitle: 'Contact',
    location: 'Cyprus',
    schedule: 'Consultations by appointment',
  },
  footer: '© 2026 YullFit — training, nutrition and healthy habits in Cyprus.',
  altHero: 'Yuliia — personal trainer YullFit',
  altPortrait: 'Yuliia — YullFit',
};

const ru: LandingCopy = {
  nav: { pricing: 'Цены', book: 'Записаться на консультацию' },
  hero: {
    localBadge: 'Тренировки • фигура • здоровые привычки',
    title: 'Начните тренироваться спокойно.\nС планом, который реально удастся сохранить.',
    subtitle:
      'Помогаю женщинам вернуть форму, выстроить регулярность и навести порядок в еде — без давления, жёстких диет и хаоса. Тренировки, питание и поддержка подстраиваются под вашу жизнь, а не наоборот.',
    ctaPrimary: 'Записаться на консультацию',
    ctaSecondary: 'Чем я могу помочь',
    serviceTiles: [
      {
        title: 'Персональный тренинг',
        desc: 'Индивидуальная работа над техникой, силой и фигурой.',
      },
      {
        title: 'Парные тренировки',
        desc: 'Занимайтесь вдвоём — с общим планом и поддержкой друг друга.',
      },
      {
        title: 'План питания',
        desc: 'Простые правила питания под повседневность.',
      },
    ],
  },
  forWho: {
    sectionLabel: 'Кому подойдёт',
    sectionTitle: 'Для кого YullFit?',
    sectionSubtitle:
      'Для женщин, которые хотят начать тренироваться или вернуть регулярность — без давления, хаоса и плана, оторванного от жизни.',
    cards: [
      {
        title: 'Для начинающих',
        desc: 'Начинаем с основ: техники, простого плана и темпа, с которым можно войти в тренировки без стресса.',
      },
      {
        title: 'Для занятых',
        desc: 'Подстроим тренировки и привычки под ваш график вместо требования «идеальной недели».',
      },
      {
        title: 'Для тех, кто любит заниматься с кем-то',
        desc: 'Персонально, вдвоём или в небольшой группе — с большей мотивацией, поддержкой и регулярностью.',
      },
      {
        title: 'Для женщин без давления на идеал',
        desc: 'Работаем над силой, энергией и фигурой без сравнения с другими и без гонки за идеалом.',
      },
    ],
  },
  help: {
    sectionLabel: 'Услуги',
    sectionTitle: 'Чем я могу вам помочь?',
    services: [
      {
        title: 'Персональные тренировки',
        desc: 'Упражнения под ваш уровень, цель и возможности сейчас.',
      },
      {
        title: 'Групповые занятия',
        desc: 'Камерная тренировка для женщин — с поддержкой группы. Даты согласовываем индивидуально.',
      },
      {
        title: 'План питания',
        desc: 'Простые правила на каждый день — без жёстких списков запретов.',
      },
      {
        title: 'Здоровые привычки',
        desc: 'Небольшие шаги, которые реально вписываются в жизнь.',
      },
      {
        title: 'Парные тренировки',
        desc: 'Совместные занятия вдвоём — общий план, взаимная поддержка и отдельный прайс.',
      },
      {
        title: 'Мотивационная поддержка',
        desc: 'Спокойная помощь, когда не хватает сил, времени или уверенности.',
      },
    ],
    closing: 'Формат лучше выбрать после короткого разговора.',
    cta: 'Договориться о разговоре',
  },
  about: {
    eyebrow: 'Познакомьтесь',
    sectionTitle: 'Несколько слов о Юлии',
    body: [
      'Я персональный тренер, но спорт — часть моей жизни уже много лет. ❤️',
      'Всё началось с бега, которым я занималась профессионально. Именно спорт научил меня выносливости, дисциплине и показал, как много можно достичь регулярной работой.',
      'Сегодня хочу делиться этой страстью с другими. Моя цель — не только проводить тренировки, но помочь людям полюбить движение и увидеть, как хорошо можно чувствовать себя в своём теле.',
      'Быть тренером для меня не просто профессия. Это моя страсть и образ жизни. 💪❤️',
    ],
    highlights: ['спокойный старт', 'реальный план', 'тренировки на Кипре'],
  },
  steps: {
    sectionLabel: 'Первый шаг',
    sectionTitle: 'Как выглядит старт?',
    items: [
      { title: 'Короткий разговор', desc: 'Вы говорите, что нужно, какая цель и как обычно проходит неделя.' },
      { title: 'Выбор формата', desc: 'Решаем, что подойдёт: персонально, парно, группа, питание или микс.' },
      { title: 'Первый план', desc: 'Стартуем с простых шагов, которые реально удержать.' },
    ],
  },
  packages: {
    sectionLabel: 'Без давления. Без жёстких диет. Без хаоса.',
    sectionTitle: 'Персональные и групповые тренировки',
    subtitle: 'Для женщин и пар — на Кипре.',
    personalTitle: 'Индивидуальные тренировки',
    singleSession: { label: 'Одна разовая тренировка', price: '25 €', note: 'Без абонемента — одна встреча, чтобы понять, как мы работаем.' },
    subscriptionsLabel: 'Абонементы',
    validityNote: 'Абонемент действует 1 месяц с дня покупки.',
    badge: 'часто выбирают',
    inclusions: [
      'Программа питания согласно вашим целям',
      'Онлайн-поддержка вне тренировок',
      'Консультации по вопросам, связанным с телом и здоровьем',
    ],
    pair: {
      title: 'Парные тренировки',
      slogan: 'Тренируйтесь вместе — достигайте больше!',
      tagline: 'Тренируйтесь вместе и поддерживайте друг друга на пути к своим целям.',
      singleSession: { label: 'Одноразовая тренировка', price: '40 €', note: 'Одна тренировка вдвоём, без обязательства на весь месяц.' },
      subscriptionsLabel: 'Абонементы',
      validityNote: 'Абонемент действителен 1 месяц с дня покупки.',
      packs: [
        {
          name: '4 занятия',
          price: '140 €',
          unit: '35 € / тренировка',
          items: [
            'Спокойный старт вдвоём',
            'Общий план и общий темп',
            'План питания и онлайн-поддержка',
          ],
          cta: 'Уточнить детали',
        },
        {
          name: '8 занятий',
          price: '280 €',
          unit: '35 € / тренировка',
          items: [
            'Регулярный месяц вместе',
            'Проще держать ритм вдвоём',
            'План питания и онлайн-поддержка',
          ],
          cta: 'Записаться на консультацию',
        },
        {
          name: '12 занятий',
          price: '420 €',
          unit: '35 € / тренировка',
          items: [
            'Больше всего совместных сессий',
            'Стабильная работа весь месяц',
            'План питания и онлайн-поддержка',
          ],
          cta: 'Уточнить детали',
        },
      ],
    },
    group: {
      title: 'Групповые тренировки',
      note: 'Камерные занятия для женщин — расписание уточняем после короткого разговора. Парные тренировки — отдельный прайс выше.',
    },
    rules: {
      title: 'Правила отмены тренировки',
      items: [
        'Отмена бронирования возможна минимум за **12 часов** до запланированной тренировки.',
        'При приобретении абонемента он является **именным** и не может быть передан третьим лицам.',
        'Срок действия абонемента начинается с даты покупки. Продление возможно только при **отмене тренировки по моей инициативе**.',
        'Неявка или отмена без предварительного уведомления приведёт **к списанию занятия** с абонемента или оплате разового тренинга.',
      ],
    },
    priceNote: 'Не уверены, какой абонемент выбрать? Напишите — подберём формат после консультации.',
    packs: [
      {
        name: '4 тренировки',
        price: '85 €',
        unit: 'ок. 21 € / тренировка',
        items: [
          'Хороший старт без большого абонемента',
          'Индивидуальная работа над техникой',
          'План питания и онлайн-поддержка',
        ],
        cta: 'Уточнить детали',
      },
      {
        name: '8 тренировок',
        price: '165 €',
        unit: 'ок. 21 € / тренировка',
        items: [
          'Регулярный ритм на весь месяц',
          'Больше времени на реальные изменения',
          'План питания и онлайн-поддержка',
        ],
        cta: 'Записаться на консультацию',
      },
      {
        name: '12 тренировок',
        price: '250 €',
        unit: 'ок. 21 € / тренировка',
        items: [
          'Больше всего занятий в абонементе',
          'Стабильная работа над силой и привычками',
          'План питания и онлайн-поддержка',
        ],
        cta: 'Уточнить детали',
      },
    ],
  },
  faq: {
    sectionLabel: '',
    sectionTitle: 'Вопросы',
    items: [
      {
        q: 'Нужен ли опыт?',
        a: 'Нет. Можно начать с основ: техники, темпа и простого плана.',
      },
      {
        q: 'Будет ли питание очень строгим?',
        a: 'Нет. Важны правила, которые можно держать каждый день, а не жёсткий «рывок».',
      },
      {
        q: 'Можно ли тренироваться вдвоём или в группе?',
        a: 'Да. У парных тренировок фиксированный прайс. Камерные групповые занятия для женщин согласовываем индивидуально.',
      },
      {
        q: 'Это на Кипре?',
        a: 'Да, в основном очно на Кипре. Место и время уточняем индивидуально.',
      },
      {
        q: 'Как отменить тренировку?',
        a: 'Бронь можно отменить минимум за 12 часов. Абонемент именной. Поздняя отмена или неявка списывает занятие с абонемента либо оплачивается как разовая тренировка. Продление абонемента — только если занятие отменяю я.',
      },
    ],
  },
  contact: {
    sectionTitle: 'Сделайте первый шаг',
    body: 'Не нужно заранее знать, какой формат выбрать. Напишите мне — на коротком разговоре подберём лучший способ начать.',
    reassurance: '',
    labelName: 'Имя',
    labelEmail: 'Эл. почта',
    labelMessage: 'Сообщение',
    placeholderName: 'Ваше имя',
    placeholderEmail: 'ваш@email.com',
    placeholderMessage: 'Кратко: что вы ищете и когда можете поговорить...',
    submit: 'Отправить',
    quickTitle: 'Контакты',
    location: 'Кипр',
    schedule: 'Консультации по предварительной записи',
  },
  footer: '© 2026 YullFit — тренировки, питание и здоровые привычки на Кипре.',
  altHero: 'Юлия — персональный тренер YullFit',
  altPortrait: 'Юлия — YullFit',
};

const copies: Record<LandingLang, LandingCopy> = { pl, en, ru };

export function getLandingCopy(lang: LandingLang): LandingCopy {
  return copies[lang];
}
