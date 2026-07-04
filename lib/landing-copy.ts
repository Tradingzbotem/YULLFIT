import type { LandingLang } from './landing-locale';

export type LandingHeroServiceTile = { title: string; desc: string };
export type LandingForWhoCard = { title: string; desc: string };
export type LandingHelpService = { title: string; desc: string };
export type LandingStep = { title: string; desc: string };
export type LandingPackage = {
  name: string;
  tagline: string;
  price: string;
  items: [string, string, string, string];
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
    body: string;
    highlights: [string, string, string];
  };
  steps: { sectionLabel: string; sectionTitle: string; items: [LandingStep, LandingStep, LandingStep] };
  packages: {
    sectionLabel: string;
    sectionTitle: string;
    subtitle: string;
    badge: string;
    priceNote: string;
    packs: [LandingPackage, LandingPackage, LandingPackage];
  };
  faq: { sectionLabel: string; sectionTitle: string; items: [LandingFaqItem, LandingFaqItem, LandingFaqItem, LandingFaqItem] };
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
        title: 'Małe grupy',
        desc: 'Kameralne treningi z energią i wsparciem.',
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
        desc: 'Możesz trenować indywidualnie albo w małej grupie — z większą motywacją, wsparciem i regularnością.',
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
        desc: 'Trening w kameralnej atmosferze, z energią i wsparciem grupy.',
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
        title: 'Wspólne treningi',
        desc: 'Dobra opcja, jeśli łatwiej Ci zacząć i utrzymać regularność z kimś obok.',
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
    body: 'Nazywam się Yuliia. Pracuję z osobami, które chcą zadbać o ciało, jedzenie i codzienne nawyki bez presji. W treningu stawiam na dobrą technikę, regularność i atmosferę, w której łatwiej zacząć — nawet jeśli długo odkładałaś pierwszy krok.',
    highlights: ['spokojny start', 'realny plan', 'trening na Cyprze'],
  },
  steps: {
    sectionLabel: 'Pierwszy krok',
    sectionTitle: 'Jak wygląda start?',
    items: [
      { title: 'Krótka rozmowa', desc: 'Mówisz, czego potrzebujesz, jaki masz cel i jak wygląda Twój tydzień.' },
      { title: 'Dobór współpracy', desc: 'Ustalamy, czy lepszy będzie trening personalny, grupa, dieta albo miks.' },
      { title: 'Pierwszy plan', desc: 'Zaczynamy od prostych kroków, które możesz realnie utrzymać.' },
    ],
  },
  packages: {
    sectionLabel: 'Bez presji. Bez skrajnych diet. Bez chaosu.',
    sectionTitle: 'Formy współpracy',
    subtitle: 'Zakres dobieramy po krótkiej konsultacji — zależnie od celu, grafiku i liczby spotkań.',
    badge: 'często wybierany',
    priceNote: 'Ceny zależą od liczby spotkań i zakresu wsparcia — ustalimy je po rozmowie.',
    packs: [
      {
        name: 'START',
        tagline: 'Dla osób, które chcą spokojnie zacząć.',
        price: 'od 249 € / miesiąc',
        items: [
          '1–2 spotkania treningowe w tygodniu',
          'Plan startowy',
          'Podstawowe wskazówki żywieniowe',
          'Kontakt między spotkaniami',
        ],
        cta: 'Zapytaj o szczegóły',
      },
      {
        name: 'KOMFORT',
        tagline: 'Dla osób, które chcą regularnego prowadzenia.',
        price: 'od 399 € / miesiąc',
        items: [
          '2 treningi personalne w tygodniu',
          'Plan treningowy',
          'Wsparcie w zdrowych nawykach',
          'Korekty między treningami',
        ],
        cta: 'Umów konsultację',
      },
      {
        name: 'PREMIUM',
        tagline: 'Dla osób, które chcą pełniejszego wsparcia.',
        price: 'od 699 € / miesiąc',
        items: [
          '3 treningi personalne w tygodniu',
          'Indywidualny plan działania',
          'Stałe monitorowanie postępów',
          'Priorytetowe terminy',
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
        q: 'Czy można trenować grupowo?',
        a: 'Tak. Dostępne są także kameralne treningi grupowe i wspólne treningi.',
      },
      {
        q: 'Czy współpraca odbywa się na Cyprze?',
        a: 'Tak, głównie lokalnie na Cyprze. Szczegóły miejsca i terminów ustalamy indywidualnie.',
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
        title: 'Small groups',
        desc: 'Intimate sessions with energy and support.',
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
        desc: 'Train one-to-one or in a small group—with more motivation, support, and consistency.',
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
        desc: 'Training in a small, friendly group — with energy and support from others.',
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
        title: 'Joint sessions',
        desc: 'A good option if starting — and staying regular — is easier with someone beside you.',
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
    body: "I'm Yuliia. I work with people who want to care for their body, food and daily habits — without pressure. In training I focus on good technique, consistency and an atmosphere where it feels easier to begin — even if you have put off that first step for a long time.",
    highlights: ['a calm start', 'a realistic plan', 'training in Cyprus'],
  },
  steps: {
    sectionLabel: 'First step',
    sectionTitle: 'What does getting started look like?',
    items: [
      { title: 'A short chat', desc: 'You share what you need, your goal and what a typical week looks like.' },
      { title: 'Choosing how we work', desc: 'We decide whether personal training, a group, nutrition or a mix fits best.' },
      { title: 'A first plan', desc: 'We begin with simple steps you can honestly keep up with.' },
    ],
  },
  packages: {
    sectionLabel: 'No pressure. No crash diets. No chaos.',
    sectionTitle: 'Ways we can work together',
    subtitle: 'We set the scope after a short consultation — depending on your goal, schedule and number of sessions.',
    badge: 'often chosen',
    priceNote: 'Prices depend on how many sessions you need and the level of support — we agree details after we talk.',
    packs: [
      {
        name: 'START',
        tagline: 'If you want a gentle start.',
        price: 'from 249 € / month',
        items: [
          '1–2 training sessions per week',
          'Starter plan',
          'Basic nutrition guidance',
          'Contact between sessions',
        ],
        cta: 'Ask for details',
      },
      {
        name: 'KOMFORT',
        tagline: 'If you want steady guidance.',
        price: 'from 399 € / month',
        items: [
          '2 personal sessions per week',
          'Training plan',
          'Support with healthy habits',
          'Tweaks between sessions',
        ],
        cta: 'Book a consultation',
      },
      {
        name: 'PREMIUM',
        tagline: 'If you want closer support.',
        price: 'from 699 € / month',
        items: [
          '3 personal sessions per week',
          'Individual action plan',
          'Ongoing progress check-ins',
          'Priority scheduling',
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
        q: 'Can I train in a group?',
        a: 'Yes. There are small group classes and joint sessions too.',
      },
      {
        q: 'Is this based in Cyprus?',
        a: 'Yes — mainly in person in Cyprus. Location and times are agreed individually.',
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
        title: 'Малые группы',
        desc: 'Камерные тренировки с энергией и поддержкой.',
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
        desc: 'Персонально или в небольшой группе — с большей мотивацией, поддержкой и регулярностью.',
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
        desc: 'Тренировка в камерной атмосфере — с поддержкой группы.',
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
        title: 'Совместные тренировки',
        desc: 'Удобно, если легче начать и не срываться, когда рядом кто-то ещё.',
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
    body: 'Меня зовут Юлия. Я работаю с теми, кто хочет позаботиться о теле, еде и привычках без давления. В тренировках — техника, регулярность и атмосфера, в которой проще начать — даже если первый шаг долго откладывался.',
    highlights: ['спокойный старт', 'реальный план', 'тренировки на Кипре'],
  },
  steps: {
    sectionLabel: 'Первый шаг',
    sectionTitle: 'Как выглядит старт?',
    items: [
      { title: 'Короткий разговор', desc: 'Вы говорите, что нужно, какая цель и как обычно проходит неделя.' },
      { title: 'Выбор формата', desc: 'Решаем, что подойдёт: персонально, группа, питание или микс.' },
      { title: 'Первый план', desc: 'Стартуем с простых шагов, которые реально удержать.' },
    ],
  },
  packages: {
    sectionLabel: 'Без давления. Без жёстких диет. Без хаоса.',
    sectionTitle: 'Форматы сотрудничества',
    subtitle: 'Объём подбираем после короткой консультации — в зависимости от цели, графика и числа встреч.',
    badge: 'часто выбирают',
    priceNote: 'Цена зависит от числа встреч и объёма поддержки — уточняем после разговора.',
    packs: [
      {
        name: 'START',
        tagline: 'Для тех, кто хочет спокойно начать.',
        price: 'от 249 € / месяц',
        items: [
          '1–2 тренировки в неделю',
          'Стартовый план',
          'Базовые рекомендации по питанию',
          'Связь между встречами',
        ],
        cta: 'Уточнить детали',
      },
      {
        name: 'KOMFORT',
        tagline: 'Для тех, кому нужно регулярное сопровождение.',
        price: 'от 399 € / месяц',
        items: [
          '2 персональные тренировки в неделю',
          'План тренировок',
          'Поддержка здоровых привычек',
          'Корректировки между тренировками',
        ],
        cta: 'Записаться на консультацию',
      },
      {
        name: 'PREMIUM',
        tagline: 'Для тех, кому нужна более плотная поддержка.',
        price: 'от 699 € / месяц',
        items: [
          '3 персональные тренировки в неделю',
          'Индивидуальный план',
          'Регулярный контроль прогресса',
          'Приоритетное расписание',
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
        q: 'Можно ли тренироваться в группе?',
        a: 'Да. Есть камерные групповые и совместные тренировки.',
      },
      {
        q: 'Это на Кипре?',
        a: 'Да, в основном очно на Кипре. Место и время уточняем индивидуально.',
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
