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
  nav: { signup: string; login: string; book: string; logout: string };
  mobileNav: {
    home: string;
    programs: string;
    contact: string;
    account: string;
  };
  infoBar: { lead: string; rest: string };
  office: {
    title: string;
    subtitle: string;
    loginTab: string;
    signupTab: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    phoneDial: string;
    phoneSearch: string;
    phoneRequired: string;
    phoneInvalid: string;
    passwordConfirm: string;
    passwordHint: string;
    loginSubmit: string;
    signupSubmit: string;
    loginError: string;
    signupError: string;
    loggingIn: string;
    signingUp: string;
    haveAccount: string;
    noAccount: string;
    showPassword: string;
    hidePassword: string;
    passwordMismatch: string;
    termsPrefix: string;
    termsLink: string;
    termsSuffix: string;
    privacyPrefix: string;
    privacyLink: string;
    privacySuffix: string;
    legalRequired: string;
    termsRequired: string;
    privacyRequired: string;
  };
  panel: {
    title: string;
    eyebrow: string;
    hello: string;
    subtitle: string;
    overview: {
      signatureLine1: string;
      signatureLine2: string;
      quickPreview: string;
      nextTraining: string;
      nextTrainingEmpty: string;
      personalTraining: string;
      today: string;
      lastMeasure: string;
      lastMeasureEmpty: string;
      newMessage: string;
      fromCoach: string;
      noNewMessages: string;
      footerLeft: string;
      footerRight: string;
    };
    home: string;
    empty: string;
    save: string;
    saving: string;
    savedCard: string;
    send: string;
    you: string;
    coachName: string;
    coachStatus: string;
    latestNote: string;
    upcomingLabel: string;
    upcomingToday: string;
    upcomingTomorrow: string;
    upcomingLater: string;
    upcomingOpenCalendar: string;
    availableSlotsLabel: string;
    availableSlotsOne: string;
    availableSlotsMany: string;
    availableSlotsWhenToday: string;
    availableSlotsWhenTomorrow: string;
    availableSlotsCta: string;
    newCoachMessageLabel: string;
    newCoachMessage: string;
    newCoachMessageCta: string;
    newCoachMessageBadge: string;
    freeNutritionBadge: string;
    emptyCoach: string;
    message: string;
    messagePlaceholder: string;
    coachHint: string;
    cardHint: string;
    briefHint: string;
    calorieHint: string;
    calendarHint: string;
    ebookHint: string;
    comingSoonBadge: string;
    onlineCoachingUnavailable: string;
    onlineCoachingHint: string;
    onlineCoachingPlaceholder: string;
    settingsHint: string;
    ebooksComingSoon: {
      badge: string;
      title: string;
      body: string;
      topicsTitle: string;
      topics: [{ title: string; desc: string }, { title: string; desc: string }, { title: string; desc: string }];
    };
    name: string;
    date: string;
    measureCol: string;
    valueCol: string;
    changeCol: string;
    historyTitle: string;
    newCard: string;
    editingHint: string;
    historyEmpty: string;
    historyMeasures: string;
    historyPhotos: string;
    rows: {
      weight: string;
      chest: string;
      waist: string;
      abdomen: string;
      hips: string;
      glutes: string;
      thighR: string;
      thighL: string;
      calfR: string;
      calfL: string;
      armR: string;
      armL: string;
    };
    photosTitle: string;
    photoFront: string;
    photoRight: string;
    photoBack: string;
    photoLeft: string;
    guidelinesTitle: string;
    guidelines: string;
    goalsLabel: string;
    goalsPlaceholder: string;
    restrictionsLabel: string;
    restrictionsPlaceholder: string;
    briefOptional: string;
    briefFilled: string;
    savedBrief: string;
    briefSaveError: string;
    healthConsentLabel: string;
    healthConsentNote: string;
    healthConsentPrivacyLink: string;
    healthConsentRequired: string;
    healthConsentGoalsSaved: string;
    healthConsentActive: string;
    healthConsentWithdraw: string;
    healthConsentWithdrawn: string;
    healthConsentWithdrawConfirm: string;
    healthConsentWithdrawError: string;
    nav: {
      overview: string;
      calendar: string;
      card: string;
      calories: string;
      onlineCoaching: string;
      coach: string;
      settings: string;
      more: string;
    };
    mobileNav: {
      home: string;
      calendar: string;
      calories: string;
      coach: string;
      more: string;
    };
    chrome: {
      notifications: string;
      notificationsAria: string;
      notificationsEmpty: string;
      dismissNotification: string;
      seeAll: string;
      coachMessageTitle: string;
      freeSlotTitle: string;
      bookingChangeTitle: string;
      bookingChangeBody: string;
      profile: string;
      adminPanel: string;
      accountMenuAria: string;
      logout: string;
    };
    tiles: {
      calendar: { title: string; desc: string };
      card: { title: string; desc: string };
      brief: { title: string; desc: string };
      calories: { title: string; desc: string };
      onlineCoaching: { title: string; desc: string };
      coach: { title: string; desc: string };
      settings: { title: string; desc: string };
    };
    settings: {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
      passwordHint: string;
      showPassword: string;
      hidePassword: string;
      submit: string;
      saving: string;
      saved: string;
      mismatch: string;
      errorWrong: string;
      errorWeak: string;
      errorSame: string;
      errorMissing: string;
      errorGeneric: string;
      errorDemo: string;
      avatarTitle: string;
      avatarHint: string;
      avatarChoose: string;
      avatarChange: string;
      avatarRemove: string;
      avatarUploading: string;
      avatarSaved: string;
      avatarRemoved: string;
      avatarErrorType: string;
      avatarErrorSize: string;
      avatarErrorUpload: string;
    };
    calendar: {
      prev: string;
      next: string;
      today: string;
      weekdays: [string, string, string, string, string, string, string];
      months: [string, string, string, string, string, string, string, string, string, string, string, string];
      add: string;
      edit: string;
      delete: string;
      cancel: string;
      titleLabel: string;
      titlePlaceholder: string;
      timeLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      fromCoach: string;
      yours: string;
      fromClient: string;
      lockedHint: string;
      lockedClientHint: string;
      emptyDay: string;
      saved: string;
      deleted: string;
      confirmDelete: string;
      missing: string;
    };
    personalCalendar: {
      title: string;
      hint: string;
      add: string;
      titleLabel: string;
      titlePlaceholder: string;
      notesPlaceholder: string;
      yours: string;
      emptyDay: string;
      saved: string;
      deleted: string;
      confirmDelete: string;
      missing: string;
      personLabel: string;
      personPlaceholder: string;
      trainingTypeLabel: string;
      trainingTypePlaceholder: string;
      paidLabel: string;
      paidYes: string;
      paidNo: string;
      sessionsLabel: string;
      packageLabel: string;
      packageNone: string;
      dayLabel: string;
      personNew: string;
      personKnown: string;
      remaining: string;
      remainingAfter: string;
      sessionOf: string;
      lastVisit: string;
      historyHint: string;
    };
    booking: {
      title: string;
      hint: string;
      adminTitle: string;
      adminHint: string;
      permissionLabel: string;
      permissionHint: string;
      available: string;
      booked: string;
      bookedBy: string;
      book: string;
      booking: string;
      bookedOk: string;
      cancelBooking: string;
      confirmCancel: string;
      cancelled: string;
      addSlot: string;
      timeRequired: string;
      slotAdded: string;
      slotDeleted: string;
      confirmDeleteSlot: string;
      confirmRelease: string;
      release: string;
      emptySlots: string;
      tooLate: string;
      alreadyBooked: string;
      forbidden: string;
      pastSlot: string;
      duplicateSlot: string;
      missingTime: string;
      badge: string;
    };
    chatAccess: {
      permissionLabel: string;
      permissionHint: string;
      statusOn: string;
      statusOff: string;
      denied: string;
    };
    calorieTable: {
      searchLabel: string;
      searchPlaceholder: string;
      results: string;
      product: string;
      per100: string;
      portion: string;
      forPortion: string;
      grams: string;
      pieces: string;
      ml: string;
      kcal: string;
      protein: string;
      carbs: string;
      fat: string;
      sugar: string;
      addToDish: string;
      dishTitle: string;
      dishHint: string;
      dishEmpty: string;
      remove: string;
      dishTotal: string;
      noResults: string;
      searching: string;
      sourceLocal: string;
      sourceCatalog: string;
      clearDish: string;
      amount: string;
      selected: string;
      serving: string;
      daySummary: string;
      eatenOfGoal: string;
      macroBelowTarget: string;
      macroInRange: string;
      macroAboveTarget: string;
      fiber: string;
      microsTitle: string;
      microsHint: string;
      microsDayHint: string;
      minerals: string;
      vitamins: string;
      sodium: string;
      potassium: string;
      calcium: string;
      magnesium: string;
      iron: string;
      zinc: string;
      vitaminA: string;
      vitaminC: string;
      vitaminD: string;
      vitaminE: string;
      vitaminB1: string;
      vitaminB2: string;
      vitaminB3: string;
      vitaminB6: string;
      vitaminB9: string;
      vitaminB12: string;
      addTo: string;
      addToMeal: string;
      mealEmpty: string;
      prevDay: string;
      nextDay: string;
      today: string;
      savingDiary: string;
      savedDiary: string;
      saveError: string;
      loadingDay: string;
      history: string;
      historyWeek: string;
      historyMonth: string;
      weekTotal: string;
      monthTotal: string;
      avgPerDay: string;
      noHistory: string;
      stepsLabel: string;
      step1Title: string;
      step1Hint: string;
      step2Title: string;
      step2Hint: string;
      step3Title: string;
      step3Hint: string;
      tabDay: string;
      tabProducts: string;
      tabRecipes: string;
      tabHistory: string;
      historyDay: string;
      addProduct: string;
      details: string;
      hideDetails: string;
      dayClosed: string;
      dayFuture: string;
      addDate: string;
      productsTitle: string;
      avgCalories: string;
      avgProtein: string;
      avgCarbs: string;
      avgFat: string;
      daysLogged: string;
      closePanel: string;
      addingTo: string;
      proteinShort: string;
      carbsShort: string;
      fatShort: string;
      prevWeek: string;
      nextWeek: string;
      goToToday: string;
      meals: {
        breakfast: string;
        snack: string;
        lunch: string;
        meal2: string;
        meal3: string;
        dinner: string;
      };
    };
  };
  hero: {
    localBadge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    serviceTiles: [LandingHeroServiceTile, LandingHeroServiceTile, LandingHeroServiceTile];
    note: { title: string; items: [string, string, string] };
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
    repsTitle: string;
    repsRole: string;
    repsVerify: string;
    repsAlt: string;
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
    homePrompt: string;
    homeCta: string;
  };
  footer: string;
  altHero: string;
  altPortrait: string;
};

const pl: LandingCopy = {
  nav: { signup: 'Zarejestruj się', login: 'Zaloguj się', book: 'Umów konsultację', logout: 'Wyloguj się' },
  mobileNav: { home: 'Start', programs: 'Programy', contact: 'Kontakt', account: 'Konto' },
  infoBar: {
    lead: 'Darmowy dziennik żywieniowy po rejestracji',
    rest: 'Kontroluj każdy posiłek, kalorie, makro i mikro',
  },
  office: {
    title: 'Strefa klienta',
    subtitle: 'Zaloguj się albo załóż konto, żeby wejść do panelu.',
    loginTab: 'Zaloguj się',
    signupTab: 'Zarejestruj się',
    email: 'Adres e-mail',
    password: 'Hasło',
    firstName: 'Imię',
    lastName: 'Nazwisko',
    phone: 'Numer telefonu',
    phoneDial: 'Kierunkowy',
    phoneSearch: 'Szukaj kraju lub kierunkowego',
    phoneRequired: 'Numer telefonu jest wymagany',
    phoneInvalid: 'Nieprawidłowy numer telefonu',
    passwordConfirm: 'Powtórz hasło',
    passwordHint: 'Minimum 8 znaków',
    loginSubmit: 'Zaloguj się',
    signupSubmit: 'Załóż konto',
    loginError: 'Nie udało się zalogować. Sprawdź dane i spróbuj ponownie.',
    signupError: 'Rejestracja nie powiodła się',
    loggingIn: 'Logowanie…',
    signingUp: 'Rejestrowanie…',
    haveAccount: 'Masz już konto?',
    noAccount: 'Nie masz jeszcze konta?',
    showPassword: 'Pokaż',
    hidePassword: 'Ukryj',
    passwordMismatch: 'Hasła nie są takie same.',
    termsPrefix: 'Akceptuję ',
    termsLink: 'Regulamin korzystania z YullFit',
    termsSuffix: '.',
    privacyPrefix: 'Zapoznałem/am się z ',
    privacyLink: 'Polityką prywatności YullFit',
    privacySuffix: '.',
    legalRequired: 'Aby utworzyć konto, zaakceptuj Regulamin i zapoznaj się z Polityką prywatności.',
    termsRequired: 'Aby utworzyć konto, zaakceptuj Regulamin.',
    privacyRequired: 'Aby utworzyć konto, zapoznaj się z Polityką prywatności.',
  },
  panel: {
    title: 'Strefa klienta',
    eyebrow: 'Współpraca z Yulią',
    hello: 'Cześć',
    subtitle: 'Tu uzupełniasz kartę wymiarów, sprawdzasz kalorie, rezerwujesz trening personalny w kalendarzu oraz piszesz do Yulii.',
    overview: {
      signatureLine1: 'Lepsza',
      signatureLine2: 'wersja Ciebie',
      quickPreview: 'Szybki podgląd',
      nextTraining: 'Najbliższy trening',
      nextTrainingEmpty: 'Brak zaplanowanego treningu',
      personalTraining: 'Trening personalny',
      today: 'Dzisiaj',
      lastMeasure: 'Ostatni pomiar',
      lastMeasureEmpty: 'Dodaj pierwszy pomiar',
      newMessage: 'Nowa wiadomość',
      fromCoach: 'od Yulii',
      noNewMessages: 'Brak nowych wiadomości',
      footerLeft: 'Zdrowie · Ruch · Równowaga',
      footerRight: 'YullFit — więcej niż trening',
    },
    home: 'Strona główna',
    empty: 'Jeszcze nic tu nie ma — uzupełnij, kiedy będziesz gotowa.',
    save: 'Zapisz',
    saving: 'Zapisywanie…',
    savedCard: 'Karta zapisana w historii — wymiary i zdjęcia są zachowane.',
    send: 'Wyślij',
    you: 'Ty',
    coachName: 'Yuliia',
    coachStatus: 'Trener personalny • online',
    latestNote: 'Wiadomość od Yulii',
    upcomingLabel: 'Twój najbliższy trening',
    upcomingToday: 'Dziś o {time} masz zarezerwowany trening personalny.',
    upcomingTomorrow: 'Jutro o {time} masz zarezerwowany trening personalny.',
    upcomingLater: '{when} o {time} masz zarezerwowany trening personalny.',
    upcomingOpenCalendar: 'Zobacz w kalendarzu',
    availableSlotsLabel: 'Wolne terminy',
    availableSlotsOne: 'W kalendarzu jest wolny termin na trening: {when} o {time}.',
    availableSlotsMany: 'W kalendarzu są wolne terminy ({count}). Najbliższy: {when} o {time}.',
    availableSlotsWhenToday: 'dziś',
    availableSlotsWhenTomorrow: 'jutro',
    availableSlotsCta: 'Zarezerwuj trening',
    newCoachMessageLabel: 'Nowa wiadomość',
    newCoachMessage: 'Yuliia napisała do Ciebie.',
    newCoachMessageCta: 'Otwórz czat',
    newCoachMessageBadge: 'Nowa',
    freeNutritionBadge: 'Darmowy',
    emptyCoach: 'Napisz, jak się czujesz albo o co chcesz zapytać. Yuliia odpisze tutaj.',
    message: 'Wiadomość',
    messagePlaceholder: 'Napisz wiadomość do Yulii...',
    coachHint: 'Czat ze wsparciem. Wiadomości od Ciebie i od Yulii są w jednym miejscu.',
    cardHint: 'Uzupełnij wymiary i zdjęcia sylwetki. Kartę możesz dodać wielokrotnie — każda zapisuje się w historii. Cele i zastrzeżenia do ćwiczeń są opcjonalne, na tej samej stronie.',
    briefHint: 'Cele i zastrzeżenia do ćwiczeń — żeby plan był dopasowany do Ciebie, nie odwrotnie.',
    calorieHint: 'Mój dzień, tabela produktów i historia — trzy osobne widoki, bez długiego scrollowania.',
    calendarHint: 'Kalendarz służy do rezerwacji treningów personalnych. Gdy Yuliia odblokuje Ci dostęp, zobaczysz tu wolne terminy i będziesz mogła zarezerwować jeden z nich.',
    ebookHint: 'Tu pojawią się ebooki żywieniowe od Yulii — jadłospisy, przepisy i przewodniki do spokojnego jedzenia.',
    comingSoonBadge: 'W przygotowaniu',
    onlineCoachingUnavailable: 'Online Coaching jest w przygotowaniu.',
    onlineCoachingHint: 'Ten widok jest na razie dostępny tylko dla zespołu YullFit. Moduł premium pojawi się tu w kolejnym etapie.',
    onlineCoachingPlaceholder: 'Online Coaching — panel w przygotowaniu.',
    settingsHint: 'Zmień zdjęcie profilowe albo hasło do konta. Nowe hasło: minimum 8 znaków.',
    ebooksComingSoon: {
      badge: 'W przygotowaniu',
      title: 'Ebooki żywieniowe już wkrótce',
      body: 'Przygotowuję dla Ciebie zbiór materiałów głównie o odżywianiu: jadłospisy, fit przepisy i krótkie przewodniki, które uzupełnią tabelę kaloryczną.',
      topicsTitle: 'Co się tu pojawi',
      topics: [
        { title: 'Jadłospisy', desc: 'Gotowe plany posiłków na kilka dni, z kalorycznością i prostymi zamianami.' },
        { title: 'Fit przepisy', desc: 'Słodkości i codzienne dania — bez kombinowania i z jasnym makro.' },
        { title: 'Przewodniki', desc: 'Krótkie materiały o świadomym jedzeniu, do których wrócisz we własnym tempie.' },
      ],
    },
    name: 'Imię',
    date: 'Data pomiaru',
    measureCol: 'Pomiar',
    valueCol: 'Wartość',
    changeCol: 'Zmiana',
    historyTitle: 'Historia kart',
    newCard: 'Nowa karta',
    editingHint: 'Edytujesz zapisaną kartę. Zapisze się w historii w miejscu tej daty.',
    historyEmpty: 'Nie ma jeszcze żadnej karty — uzupełnij wymiary i zdjęcia, potem zapisz.',
    historyMeasures: 'pomiary',
    historyPhotos: 'zdjęcia',
    rows: {
      weight: 'Waga (kg)',
      chest: 'Klatka piersiowa (cm)',
      waist: 'Talia — najwęższe miejsce (cm)',
      abdomen: 'Brzuch — na wysokości pępka (cm)',
      hips: 'Biodra — najszersze miejsce (cm)',
      glutes: 'Pośladki — najszersze miejsce (cm)',
      thighR: 'Prawe udo (cm)',
      thighL: 'Lewe udo (cm)',
      calfR: 'Prawa łydka (cm)',
      calfL: 'Lewa łydka (cm)',
      armR: 'Prawe ramię (cm)',
      armL: 'Lewe ramię (cm)',
    },
    photosTitle: 'Zdjęcia sylwetki',
    photoFront: 'Przód',
    photoRight: 'Prawa strona',
    photoBack: 'Tył',
    photoLeft: 'Lewa strona',
    guidelinesTitle: 'Zasady pomiaru',
    guidelines:
      'Mierz rano, przed jedzeniem, w podobnych warunkach. Taśma przylega, ale nie zaciska skóry. Zawsze te same punkty. Nową kartę możesz dodać w każdej chwili — poprzednie zostają w historii.',
    goalsLabel: 'Jakie masz cele?',
    goalsPlaceholder: 'Np. wrócić do regularności, wzmocnić plecy, poczuć się pewniej w ciele…',
    restrictionsLabel: 'Zastrzeżenia do ćwiczeń',
    restrictionsPlaceholder: 'Kontuzje, ból, czego unikać, ciąża, operacje, ograniczenia lekarza…',
    briefOptional: 'Opcjonalnie',
    briefFilled: 'Uzupełnione',
    savedBrief: 'Cele i zastrzeżenia zapisane.',
    briefSaveError: 'Nie udało się zapisać. Spróbuj ponownie za chwilę.',
    healthConsentLabel:
      'Wyrażam wyraźną zgodę na przetwarzanie podanych przeze mnie danych dotyczących zdrowia w celu dostosowania treningu i obsługi mojego profilu w YullFit.',
    healthConsentNote: 'Zgoda jest dobrowolna i może zostać wycofana.',
    healthConsentPrivacyLink: 'Polityka prywatności',
    healthConsentRequired: 'Żeby zapisać informacje zdrowotne, zaznacz zgodę na ich przetwarzanie.',
    healthConsentGoalsSaved: 'Cele zostały zapisane. Żeby zapisać informacje zdrowotne, zaznacz zgodę na ich przetwarzanie.',
    healthConsentActive: 'Zgoda na przetwarzanie danych zdrowotnych jest aktywna.',
    healthConsentWithdraw: 'Wycofaj zgodę',
    healthConsentWithdrawn: 'Zgoda została wycofana. Nowe informacje zdrowotne nie będą zapisywane.',
    healthConsentWithdrawConfirm:
      'Wycofać zgodę? Nowe informacje zdrowotne nie będą zapisywane. Wcześniejsze dane pozostaną w profilu.',
    healthConsentWithdrawError: 'Nie udało się wycofać zgody. Spróbuj ponownie za chwilę.',
    nav: {
      overview: 'Przegląd',
      calendar: 'Kalendarz',
      card: 'Karta wymiarów',
      calories: 'Dziennik żywieniowy',
      onlineCoaching: 'Online Coaching',
      coach: 'Czat z Yulią',
      settings: 'Ustawienia',
      more: 'Więcej',
    },
    mobileNav: {
      home: 'Start',
      calendar: 'Kalendarz',
      calories: 'Kalorie',
      coach: 'Trener',
      more: 'Więcej',
    },
    chrome: {
      notifications: 'Powiadomienia',
      notificationsAria: 'Powiadomienia',
      notificationsEmpty: 'Nie masz nowych powiadomień.',
      dismissNotification: 'Usuń powiadomienie',
      seeAll: 'Zobacz wszystkie',
      coachMessageTitle: 'Nowa wiadomość od Yulii',
      freeSlotTitle: 'Nowy wolny termin',
      bookingChangeTitle: 'Zmiana rezerwacji',
      bookingChangeBody: 'Anulowano: {when}',
      profile: 'Mój profil',
      adminPanel: 'Panel admina',
      accountMenuAria: 'Menu konta',
      logout: 'Wyloguj się',
    },
    tiles: {
      calendar: { title: 'Kalendarz treningów', desc: 'Wolne terminy od Yulii — wybierz godzinę i zarezerwuj trening personalny.' },
      card: { title: 'Karta wymiarów', desc: 'Waga, obwody, zdjęcia — oraz opcjonalnie cele i zastrzeżenia do ćwiczeń.' },
      brief: { title: 'Cele i zastrzeżenia', desc: 'Czego chcesz i czego ćwiczenia nie powinny ruszać.' },
      calories: { title: 'Dziennik żywieniowy', desc: 'Kontroluj posiłki, kalorie, makro i mikro w jednym miejscu.' },
      onlineCoaching: {
        title: 'Online Coaching',
        desc: 'Indywidualny coaching online — funkcja jest jeszcze w przygotowaniu.',
      },
      coach: { title: 'Czat z Yulią', desc: 'Napisz i odbierz wiadomość — w jedną i w drugą stronę.' },
      settings: { title: 'Ustawienia', desc: 'Zdjęcie profilowe i hasło do konta — w jednym miejscu.' },
    },
    settings: {
      currentPassword: 'Obecne hasło',
      newPassword: 'Nowe hasło',
      confirmPassword: 'Powtórz nowe hasło',
      passwordHint: 'Minimum 8 znaków',
      showPassword: 'Pokaż',
      hidePassword: 'Ukryj',
      submit: 'Zmień hasło',
      saving: 'Zmieniam…',
      saved: 'Hasło zostało zmienione.',
      mismatch: 'Nowe hasła nie są takie same.',
      errorWrong: 'Obecne hasło jest nieprawidłowe.',
      errorWeak: 'Nowe hasło musi mieć minimum 8 znaków.',
      errorSame: 'Nowe hasło musi być inne niż obecne.',
      errorMissing: 'Uzupełnij wszystkie pola.',
      errorGeneric: 'Nie udało się zmienić hasła. Spróbuj ponownie za chwilę.',
      errorDemo: 'Zmiana hasła jest dostępna po zalogowaniu na prawdziwe konto.',
      avatarTitle: 'Zdjęcie profilowe',
      avatarHint: 'To zdjęcie pojawi się jako miniaturka przy Twoim imieniu w panelu. JPG, PNG lub WebP, maks. 5 MB.',
      avatarChoose: 'Wybierz zdjęcie',
      avatarChange: 'Zmień zdjęcie',
      avatarRemove: 'Usuń',
      avatarUploading: 'Wgrywanie…',
      avatarSaved: 'Zdjęcie profilowe zostało zapisane.',
      avatarRemoved: 'Zdjęcie profilowe zostało usunięte.',
      avatarErrorType: 'Dozwolone są tylko pliki graficzne (JPG, PNG, WebP).',
      avatarErrorSize: 'Plik jest za duży — maksymalnie 5 MB.',
      avatarErrorUpload: 'Nie udało się zapisać zdjęcia. Spróbuj ponownie.',
    },
    calendar: {
      prev: 'Poprzedni miesiąc',
      next: 'Następny miesiąc',
      today: 'Dziś',
      weekdays: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'],
      months: ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'],
      add: 'Dodaj trening',
      edit: 'Edytuj',
      delete: 'Usuń',
      cancel: 'Anuluj',
      titleLabel: 'Nazwa treningu',
      titlePlaceholder: 'Np. nogi, cardio, trening z Yulią…',
      timeLabel: 'Godzina (opcjonalnie)',
      notesLabel: 'Notatka',
      notesPlaceholder: 'Ćwiczenia, seria, miejsce — krótko, jak Ci wygodnie.',
      fromCoach: 'Od Yulii',
      yours: 'Twój zapis',
      fromClient: 'Zapis klientki',
      lockedHint: 'Ten trening dodała Yuliia — możesz go zobaczyć, ale nie edytować.',
      lockedClientHint: 'Ten zapis dodała klientka — możesz go zobaczyć, ale nie edytować.',
      emptyDay: 'Na ten dzień nie ma jeszcze treningu.',
      saved: 'Trening zapisany w kalendarzu.',
      deleted: 'Trening usunięty z kalendarza.',
      confirmDelete: 'Usunąć ten trening z kalendarza?',
      missing: 'Podaj nazwę treningu.',
    },
    personalCalendar: {
      title: 'Kalendarz Yulii',
      hint: 'Wpisz osobę — od razu zobaczysz, czy opłaciła, ile ma treningów, godzinę, dzień i jaki to trening. Tylko Ty to widzisz.',
      add: 'Dodaj trening',
      titleLabel: 'Tytuł',
      titlePlaceholder: 'Np. Anna Kowalska',
      notesPlaceholder: 'Ćwiczenia, miejsce, przypomnienie — jak Ci wygodnie.',
      yours: 'Wpis',
      emptyDay: 'Na ten dzień nie ma jeszcze treningu.',
      saved: 'Trening zapisany w kalendarzu.',
      deleted: 'Trening usunięty z kalendarza.',
      confirmDelete: 'Usunąć ten trening z kalendarza?',
      missing: 'Podaj imię i nazwisko osoby.',
      personLabel: 'Osoba',
      personPlaceholder: 'Wybierz z historii albo wpisz nową osobę…',
      trainingTypeLabel: 'Jaki trening',
      trainingTypePlaceholder: 'Np. personalny, nogi, góra, cardio…',
      paidLabel: 'Opłata',
      paidYes: 'Opłacone',
      paidNo: 'Nieopłacone',
      sessionsLabel: 'Ile treningów już',
      packageLabel: 'Karnet',
      packageNone: 'Bez karnetu',
      dayLabel: 'Dzień',
      personNew: 'Nowa osoba — uzupełnij opłatę, liczbę treningów i rodzaj.',
      personKnown: '{name} ma już {count} treningów w kalendarzu.',
      remaining: 'Zostało {count} z {total}.',
      remainingAfter: 'Po tym treningu zostanie {count}.',
      sessionOf: 'Trening {done} z {total}',
      lastVisit: 'Ostatnio: {when}{paid}{type}',
      historyHint: 'Kliknij pole — podpowiem osoby już wpisane w ten kalendarz.',
    },
    booking: {
      title: 'Trening personalny',
      hint: 'Yuliia udostępnia tu wolne terminy. Wybierz godzinę i zarezerwuj — odwołanie jest możliwe najpóźniej 12 godzin wcześniej.',
      adminTitle: 'Terminy treningów personalnych',
      adminHint: 'Kliknij dzień w kalendarzu i wybierz godziny wolnych terminów. Zarezerwowanych slotów nie da się usunąć.',
      permissionLabel: 'Może rezerwować treningi personalne',
      permissionHint: 'Dopiero po zaznaczeniu tej opcji klientka zobaczy wolne terminy w kalendarzu i będzie mogła zarezerwować trening.',
      available: 'Wolny termin',
      booked: 'Zarezerwowany',
      bookedBy: 'Zarezerwowała',
      book: 'Zarezerwuj',
      booking: 'Rezerwuję…',
      bookedOk: 'Termin zarezerwowany.',
      cancelBooking: 'Odwołaj rezerwację',
      confirmCancel: 'Odwołać tę rezerwację? Termin znów będzie wolny.',
      cancelled: 'Rezerwacja odwołana.',
      addSlot: 'Dodaj wolny termin',
      timeRequired: 'Godzina',
      slotAdded: 'Wolny termin dodany.',
      slotDeleted: 'Termin usunięty.',
      confirmDeleteSlot: 'Usunąć ten termin z kalendarza?',
      confirmRelease: 'Zwolnić ten termin? Rezerwacja klientki zostanie odwołana.',
      release: 'Zwolnij termin',
      emptySlots: 'Na ten dzień nie ma jeszcze wolnych terminów.',
      tooLate: 'Rezerwację można odwołać najpóźniej 12 godzin przed treningiem.',
      alreadyBooked: 'Ten termin jest już zajęty.',
      forbidden: 'Nie masz uprawnienia do rezerwacji treningów personalnych.',
      pastSlot: 'Nie można zarezerwować minionego terminu.',
      duplicateSlot: 'Taki termin już istnieje.',
      missingTime: 'Podaj godzinę terminu.',
      badge: 'PT',
    },
    chatAccess: {
      permissionLabel: 'Czat z Yulią',
      permissionHint: 'Pozwala użytkownikowi pisać bezpośrednio do Yulii.',
      statusOn: 'Dostęp aktywny',
      statusOff: 'Brak dostępu',
      denied: 'Nie masz dostępu do czatu z Yulią.',
    },
    calorieTable: {
      searchLabel: 'Szukaj produktu',
      searchPlaceholder: 'Np. jajko, ryż, pierś z kurczaka, Coca-Cola…',
      results: 'Wyniki na 100 g',
      product: 'Produkt',
      per100: 'na 100 g',
      portion: 'Twoja porcja',
      forPortion: 'Dla tej porcji',
      grams: 'g',
      pieces: 'szt',
      ml: 'ml',
      kcal: 'Kalorie',
      protein: 'Białko',
      carbs: 'Węgle',
      fat: 'Tłuszcz',
      sugar: 'Cukry',
      addToDish: 'Dodaj do potrawy',
      dishTitle: 'Potrawa / posiłek',
      dishHint: 'Dodaj składniki z własnymi gramaturami — suma pokaże kalorie całej potrawy.',
      dishEmpty: 'Nic jeszcze nie dodałaś. Wybierz produkt i wpisz ilość.',
      remove: 'Usuń',
      dishTotal: 'Razem',
      noResults: 'Nie ma takiego produktu w tabeli. Spróbuj innej nazwy albo marki.',
      searching: 'szukam w katalogu…',
      sourceLocal: 'tabela YullFit',
      sourceCatalog: 'katalog produktów',
      clearDish: 'Wyczyść potrawę',
      amount: 'Ilość',
      selected: 'Wybrany produkt',
      serving: 'Porcja',
      daySummary: 'Dzienne podsumowanie',
      eatenOfGoal: 'spożyto / cel',
      macroBelowTarget: 'poniżej celu',
      macroInRange: 'w dobrym zakresie',
      macroAboveTarget: 'powyżej celu',
      fiber: 'Błonnik',
      microsTitle: 'Witaminy i minerały',
      microsHint: 'Typowe wartości mikro — rozwiń, żeby zobaczyć szczegóły.',
      microsDayHint: 'Suma witamin i minerałów z posiłków tego dnia — rozwiń, żeby zobaczyć szczegóły.',
      minerals: 'Minerały',
      vitamins: 'Witaminy',
      sodium: 'Sód',
      potassium: 'Potas',
      calcium: 'Wapń',
      magnesium: 'Magnez',
      iron: 'Żelazo',
      zinc: 'Cynk',
      vitaminA: 'Witamina A',
      vitaminC: 'Witamina C',
      vitaminD: 'Witamina D',
      vitaminE: 'Witamina E',
      vitaminB1: 'Witamina B1',
      vitaminB2: 'Witamina B2',
      vitaminB3: 'Witamina B3',
      vitaminB6: 'Witamina B6',
      vitaminB9: 'Kwas foliowy',
      vitaminB12: 'Witamina B12',
      addTo: 'Dodaj do',
      addToMeal: 'Dodaj do posiłku',
      mealEmpty: 'Nic tu jeszcze nie ma.',
      prevDay: 'Poprzedni dzień',
      nextDay: 'Następny dzień',
      today: 'Dziś',
      savingDiary: 'Zapisuję…',
      savedDiary: 'Zapisano w dzienniku',
      saveError: 'Nie udało się zapisać posiłków. Spróbuj jeszcze raz.',
      loadingDay: 'Wczytuję dzień…',
      history: 'Historia',
      historyWeek: 'Tydzień',
      historyMonth: 'Miesiąc',
      weekTotal: 'Suma tygodnia',
      monthTotal: 'Suma miesiąca',
      avgPerDay: 'Średnia na dzień',
      noHistory: 'W tym okresie nie ma jeszcze zapisanych posiłków.',
      stepsLabel: 'Jak dodać produkt',
      step1Title: 'Wybierz produkt',
      step1Hint: 'Wpisz nazwę i kliknij pozycję z listy.',
      step2Title: 'Określ gramaturę',
      step2Hint: 'Ustaw swoją porcję w gramach, sztukach albo ml.',
      step3Title: 'Dodaj do posiłku',
      step3Hint: 'Wybierz śniadanie, obiad albo inny posiłek i dodaj.',
      tabDay: 'Mój dzień',
      tabProducts: 'Tabela produktów',
      tabRecipes: 'Szybkie przepisy',
      tabHistory: 'Historia',
      historyDay: 'Dzień',
      addProduct: 'Dodaj produkt',
      details: 'Szczegóły',
      hideDetails: 'Zwiń',
      dayClosed: 'Dzień zakończony — dane tylko do podglądu.',
      dayFuture: 'Ten dzień jeszcze nie nastąpił.',
      addDate: 'Data',
      productsTitle: 'Tabela produktów',
      avgCalories: 'Średnia kalorii',
      avgProtein: 'Średnie białko',
      avgCarbs: 'Średnie węgle',
      avgFat: 'Średni tłuszcz',
      daysLogged: 'Dni zapisane',
      closePanel: 'Zamknij',
      addingTo: 'Dodajesz do',
      proteinShort: 'B',
      carbsShort: 'W',
      fatShort: 'T',
      prevWeek: 'Poprzedni tydzień',
      nextWeek: 'Następny tydzień',
      goToToday: 'Przejdź do dziś',
      meals: {
        breakfast: 'Śniadanie',
        snack: 'II śniadanie',
        lunch: 'Obiad',
        meal2: 'Przekąska',
        meal3: 'Inne',
        dinner: 'Kolacja',
      },
    },
  },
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
    note: {
      title: 'Darmowy\ndziennik żywieniowy\npo rejestracji!',
      items: ['Kalorie', 'Makro i mikro', 'Podsumowanie dnia, tygodnia i miesiąca'],
    },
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
    repsTitle: 'Zarejestrowana w REPs Polska',
    repsRole: 'Instruktorka siłowni i trenerka fitness (EQF 3)',
    repsVerify: 'Zobacz wpis w rejestrze →',
    repsAlt: 'Logo REPs Polska',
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
    homePrompt: 'Nie wiesz, od czego zacząć? Napisz — dobierzemy formę współpracy po krótkiej rozmowie.',
    homeCta: 'Przejdź do kontaktu',
  },
  footer: '© 2026 YullFit — trening, dieta i zdrowe nawyki na Cyprze.',
  altHero: 'Yuliia — personal trainer YullFit',
  altPortrait: 'Yuliia — YullFit',
};

const en: LandingCopy = {
  nav: { signup: 'Sign up', login: 'Log in', book: 'Book a consultation', logout: 'Log out' },
  mobileNav: { home: 'Home', programs: 'Programs', contact: 'Contact', account: 'Account' },
  infoBar: {
    lead: 'Free food diary after you sign up',
    rest: 'Track every meal, calories, macros and micros',
  },
  office: {
    title: 'Client area',
    subtitle: 'Log in or create an account to open your dashboard.',
    loginTab: 'Log in',
    signupTab: 'Sign up',
    email: 'Email',
    password: 'Password',
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone number',
    phoneDial: 'Country code',
    phoneSearch: 'Search country or code',
    phoneRequired: 'Phone number is required',
    phoneInvalid: 'Enter a valid phone number',
    passwordConfirm: 'Repeat password',
    passwordHint: 'At least 8 characters',
    loginSubmit: 'Log in',
    signupSubmit: 'Create account',
    loginError: 'Could not log in. Check your details and try again.',
    signupError: 'Registration failed',
    loggingIn: 'Logging in…',
    signingUp: 'Creating account…',
    haveAccount: 'Already have an account?',
    noAccount: "Don't have an account yet?",
    showPassword: 'Show',
    hidePassword: 'Hide',
    passwordMismatch: 'Passwords do not match.',
    termsPrefix: 'I accept the ',
    termsLink: 'YullFit Terms of Use',
    termsSuffix: '.',
    privacyPrefix: 'I have read the ',
    privacyLink: 'YullFit Privacy Policy',
    privacySuffix: '.',
    legalRequired: 'To create an account, accept the Terms of Use and confirm that you have read the Privacy Policy.',
    termsRequired: 'To create an account, accept the Terms of Use.',
    privacyRequired: 'To create an account, confirm that you have read the Privacy Policy.',
  },
  panel: {
    title: 'Client area',
    eyebrow: 'Working with Yuliia',
    hello: 'Hi',
    subtitle: 'Update your measurement card, check product calories, book personal training in the calendar, and message Yuliia.',
    overview: {
      signatureLine1: 'A better',
      signatureLine2: 'version of you',
      quickPreview: 'Quick look',
      nextTraining: 'Next session',
      nextTrainingEmpty: 'No training planned',
      personalTraining: 'Personal training',
      today: 'Today',
      lastMeasure: 'Last measurement',
      lastMeasureEmpty: 'Add your first measurement',
      newMessage: 'New message',
      fromCoach: 'from Yuliia',
      noNewMessages: 'No new messages',
      footerLeft: 'Health · Movement · Balance',
      footerRight: 'YullFit — more than training',
    },
    home: 'Homepage',
    empty: 'Nothing here yet — fill this in when you are ready.',
    save: 'Save',
    saving: 'Saving…',
    savedCard: 'Card saved in history — your measurements and photos are stored.',
    send: 'Send',
    you: 'You',
    coachName: 'Yuliia',
    coachStatus: 'Personal trainer • online',
    latestNote: 'Message from Yuliia',
    upcomingLabel: 'Your next training',
    upcomingToday: 'Today at {time} you have a personal training booked.',
    upcomingTomorrow: 'Tomorrow at {time} you have a personal training booked.',
    upcomingLater: 'On {when} at {time} you have a personal training booked.',
    upcomingOpenCalendar: 'Open calendar',
    availableSlotsLabel: 'Free slots',
    availableSlotsOne: 'There is a free training slot in the calendar: {when} at {time}.',
    availableSlotsMany: 'There are {count} free training slots. The nearest: {when} at {time}.',
    availableSlotsWhenToday: 'today',
    availableSlotsWhenTomorrow: 'tomorrow',
    availableSlotsCta: 'Book a session',
    newCoachMessageLabel: 'New message',
    newCoachMessage: 'Yuliia wrote to you.',
    newCoachMessageCta: 'Open chat',
    newCoachMessageBadge: 'New',
    freeNutritionBadge: 'Free',
    emptyCoach: 'Write how you feel or what you want to ask. Yuliia will reply here.',
    message: 'Message',
    messagePlaceholder: 'Write a message to Yuliia...',
    coachHint: 'A two-way chat. Messages from you and from Yuliia stay in one place.',
    cardHint: 'Fill in your measurements and progress photos. You can add a card as often as you like — each one stays in history. Goals and exercise restrictions are optional, on this same page.',
    briefHint: 'Goals and exercise restrictions — so the plan fits you, not the other way around.',
    calorieHint: 'My day, the product table and history — three separate views, without a long scroll.',
    calendarHint: 'This calendar is for booking personal training. When Yuliia unlocks access, you will see free slots and can book one.',
    ebookHint: 'Nutrition ebooks from Yuliia will appear here — meal plans, recipes and guides for calmer eating.',
    comingSoonBadge: 'Coming soon',
    onlineCoachingUnavailable: 'Online Coaching is coming soon.',
    onlineCoachingHint: 'This view is currently available only to the YullFit team. The premium module will appear here in a later stage.',
    onlineCoachingPlaceholder: 'Online Coaching — panel in preparation.',
    settingsHint: 'Change your profile photo or account password. New password: at least 8 characters.',
    ebooksComingSoon: {
      badge: 'Coming soon',
      title: 'Nutrition ebooks are on the way',
      body: 'I am preparing a set of materials focused on food: meal plans, fit recipes and short guides that will sit next to the calorie table.',
      topicsTitle: 'What will land here',
      topics: [
        { title: 'Meal plans', desc: 'Ready-made days of eating, with calories and simple swaps.' },
        { title: 'Fit recipes', desc: 'Sweets and everyday meals — no fuss, with clear macros.' },
        { title: 'Guides', desc: 'Short reads on mindful eating that you can return to at your own pace.' },
      ],
    },
    name: 'Name',
    date: 'Measurement date',
    measureCol: 'Measurement',
    valueCol: 'Value',
    changeCol: 'Change',
    historyTitle: 'Card history',
    newCard: 'New card',
    editingHint: 'You are editing a saved card. The change will stay in history for this date.',
    historyEmpty: 'No cards yet — fill in measurements and photos, then save.',
    historyMeasures: 'measurements',
    historyPhotos: 'photos',
    rows: {
      weight: 'Weight (kg)',
      chest: 'Chest (cm)',
      waist: 'Waist — narrowest point (cm)',
      abdomen: 'Abdomen — at navel (cm)',
      hips: 'Hips — widest point (cm)',
      glutes: 'Glutes — widest point (cm)',
      thighR: 'Right thigh (cm)',
      thighL: 'Left thigh (cm)',
      calfR: 'Right calf (cm)',
      calfL: 'Left calf (cm)',
      armR: 'Right upper arm (cm)',
      armL: 'Left upper arm (cm)',
    },
    photosTitle: 'Progress photos',
    photoFront: 'Front',
    photoRight: 'Right side',
    photoBack: 'Back',
    photoLeft: 'Left side',
    guidelinesTitle: 'Measurement guidelines',
    guidelines:
      'Measure in the morning before eating, under similar conditions. Keep the tape snug, not tight. Use the same points each time. You can add a new card whenever you like — earlier ones stay in history.',
    goalsLabel: 'What are your goals?',
    goalsPlaceholder: 'E.g. get back into a routine, strengthen your back, feel more at ease in your body…',
    restrictionsLabel: 'Exercise restrictions',
    restrictionsPlaceholder: 'Injuries, pain, movements to avoid, pregnancy, surgery, doctor’s limits…',
    briefOptional: 'Optional',
    briefFilled: 'Filled in',
    savedBrief: 'Goals and restrictions saved.',
    briefSaveError: 'Could not save. Please try again in a moment.',
    healthConsentLabel:
      'I explicitly consent to the processing of the health data I provide for the purpose of adapting training and managing my YullFit profile.',
    healthConsentNote: 'Consent is voluntary and may be withdrawn.',
    healthConsentPrivacyLink: 'Privacy Policy',
    healthConsentRequired: 'To save health information, please tick the consent to process it.',
    healthConsentGoalsSaved: 'Your goals were saved. To save health information, please tick the consent to process it.',
    healthConsentActive: 'Your consent to process health data is active.',
    healthConsentWithdraw: 'Withdraw consent',
    healthConsentWithdrawn: 'Consent has been withdrawn. New health information will not be saved.',
    healthConsentWithdrawConfirm:
      'Withdraw consent? New health information will not be saved. Previously saved data will stay in your profile.',
    healthConsentWithdrawError: 'Could not withdraw consent. Please try again in a moment.',
    nav: {
      overview: 'Overview',
      calendar: 'Calendar',
      card: 'Measurements',
      calories: 'Nutrition diary',
      onlineCoaching: 'Online Coaching',
      coach: 'Chat with Yuliia',
      settings: 'Settings',
      more: 'More',
    },
    mobileNav: {
      home: 'Home',
      calendar: 'Calendar',
      calories: 'Calories',
      coach: 'Coach',
      more: 'More',
    },
    chrome: {
      notifications: 'Notifications',
      notificationsAria: 'Notifications',
      notificationsEmpty: 'You have no new notifications.',
      dismissNotification: 'Dismiss notification',
      seeAll: 'See all',
      coachMessageTitle: 'New message from Yuliia',
      freeSlotTitle: 'New free slot',
      bookingChangeTitle: 'Booking change',
      bookingChangeBody: 'Cancelled: {when}',
      profile: 'My profile',
      adminPanel: 'Admin panel',
      accountMenuAria: 'Account menu',
      logout: 'Log out',
    },
    tiles: {
      calendar: { title: 'Training calendar', desc: 'Free slots from Yuliia — pick a time and book a personal session.' },
      card: { title: 'Measurement card', desc: 'Weight, circumferences, photos — and optional goals and exercise restrictions.' },
      brief: { title: 'Goals & restrictions', desc: 'What you want, and what training should not touch.' },
      calories: { title: 'Nutrition diary', desc: 'Track meals, calories, macros and micros in one place.' },
      onlineCoaching: {
        title: 'Online Coaching',
        desc: 'Individual online coaching — this feature is still being prepared.',
      },
      coach: { title: 'Chat with Yuliia', desc: 'Send and receive messages in one thread.' },
      settings: { title: 'Settings', desc: 'Profile photo and account password — in one place.' },
    },
    settings: {
      currentPassword: 'Current password',
      newPassword: 'New password',
      confirmPassword: 'Repeat new password',
      passwordHint: 'At least 8 characters',
      showPassword: 'Show',
      hidePassword: 'Hide',
      submit: 'Change password',
      saving: 'Saving…',
      saved: 'Your password has been changed.',
      mismatch: 'The new passwords do not match.',
      errorWrong: 'The current password is incorrect.',
      errorWeak: 'The new password must be at least 8 characters.',
      errorSame: 'The new password must be different from the current one.',
      errorMissing: 'Please fill in all fields.',
      errorGeneric: 'Could not change the password. Please try again in a moment.',
      errorDemo: 'Password change is available after signing in with a real account.',
      avatarTitle: 'Profile photo',
      avatarHint: 'This photo appears as a thumbnail next to your name in the panel. JPG, PNG or WebP, max 5 MB.',
      avatarChoose: 'Choose photo',
      avatarChange: 'Change photo',
      avatarRemove: 'Remove',
      avatarUploading: 'Uploading…',
      avatarSaved: 'Your profile photo has been saved.',
      avatarRemoved: 'Your profile photo has been removed.',
      avatarErrorType: 'Only image files are allowed (JPG, PNG, WebP).',
      avatarErrorSize: 'The file is too large — 5 MB maximum.',
      avatarErrorUpload: 'Could not save the photo. Please try again.',
    },
    calendar: {
      prev: 'Previous month',
      next: 'Next month',
      today: 'Today',
      weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      add: 'Add workout',
      edit: 'Edit',
      delete: 'Delete',
      cancel: 'Cancel',
      titleLabel: 'Workout name',
      titlePlaceholder: 'E.g. legs, cardio, session with Yuliia…',
      timeLabel: 'Time (optional)',
      notesLabel: 'Note',
      notesPlaceholder: 'Exercises, sets, place — keep it short.',
      fromCoach: 'From Yuliia',
      yours: 'Your entry',
      fromClient: 'Client entry',
      lockedHint: 'Yuliia added this session — you can view it, but not edit it.',
      lockedClientHint: 'The client added this entry — you can view it, but not edit it.',
      emptyDay: 'No workout on this day yet.',
      saved: 'Workout saved to the calendar.',
      deleted: 'Workout removed from the calendar.',
      confirmDelete: 'Remove this workout from the calendar?',
      missing: 'Enter a workout name.',
    },
    personalCalendar: {
      title: 'Yuliia’s calendar',
      hint: 'Type a person — you’ll immediately see whether they paid, how many sessions they have, the time, the day, and the training type. Only you can see this.',
      add: 'Add session',
      titleLabel: 'Title',
      titlePlaceholder: 'E.g. Anna Kowalska',
      notesPlaceholder: 'Exercises, place, reminder — keep it short.',
      yours: 'Entry',
      emptyDay: 'No session on this day yet.',
      saved: 'Session saved to the calendar.',
      deleted: 'Session removed from the calendar.',
      confirmDelete: 'Remove this session from the calendar?',
      missing: 'Enter the person’s name.',
      personLabel: 'Person',
      personPlaceholder: 'Pick from history or type a new person…',
      trainingTypeLabel: 'Training type',
      trainingTypePlaceholder: 'E.g. personal, legs, upper body, cardio…',
      paidLabel: 'Payment',
      paidYes: 'Paid',
      paidNo: 'Unpaid',
      sessionsLabel: 'Sessions so far',
      packageLabel: 'Package',
      packageNone: 'No package',
      dayLabel: 'Day',
      personNew: 'New person — fill in payment, session count and training type.',
      personKnown: '{name} already has {count} sessions in the calendar.',
      remaining: '{count} of {total} left.',
      remainingAfter: '{count} will be left after this session.',
      sessionOf: 'Session {done} of {total}',
      lastVisit: 'Last time: {when}{paid}{type}',
      historyHint: 'Tap the field — I’ll suggest people already saved in this calendar.',
    },
    booking: {
      title: 'Personal training',
      hint: 'Yuliia opens free slots here. Pick a time and book — you can cancel at least 12 hours ahead.',
      adminTitle: 'Personal training slots',
      adminHint: 'Click a day in the calendar and choose the hours for free slots. Booked slots cannot be deleted.',
      permissionLabel: 'Can book personal training',
      permissionHint: 'Only after this is checked will the client see free slots in the calendar and be able to book.',
      available: 'Free slot',
      booked: 'Booked',
      bookedBy: 'Booked by',
      book: 'Book',
      booking: 'Booking…',
      bookedOk: 'Slot booked.',
      cancelBooking: 'Cancel booking',
      confirmCancel: 'Cancel this booking? The slot will become free again.',
      cancelled: 'Booking cancelled.',
      addSlot: 'Add free slot',
      timeRequired: 'Time',
      slotAdded: 'Free slot added.',
      slotDeleted: 'Slot removed.',
      confirmDeleteSlot: 'Remove this slot from the calendar?',
      confirmRelease: 'Release this slot? The client booking will be cancelled.',
      release: 'Release slot',
      emptySlots: 'No free slots on this day yet.',
      tooLate: 'Bookings can be cancelled at least 12 hours before the session.',
      alreadyBooked: 'This slot is already taken.',
      forbidden: 'You do not have permission to book personal training.',
      pastSlot: 'Past slots cannot be booked.',
      duplicateSlot: 'This slot already exists.',
      missingTime: 'Enter a time for the slot.',
      badge: 'PT',
    },
    chatAccess: {
      permissionLabel: 'Chat with Yuliia',
      permissionHint: 'Allows the user to message Yuliia directly.',
      statusOn: 'Access active',
      statusOff: 'No access',
      denied: 'You do not have access to chat with Yuliia.',
    },
    calorieTable: {
      searchLabel: 'Search a product',
      searchPlaceholder: 'E.g. egg, rice, chicken breast, Coca-Cola…',
      results: 'Results per 100 g',
      product: 'Product',
      per100: 'per 100 g',
      portion: 'Your portion',
      forPortion: 'For this portion',
      grams: 'g',
      pieces: 'pcs',
      ml: 'ml',
      kcal: 'Calories',
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      sugar: 'Sugars',
      addToDish: 'Add to dish',
      dishTitle: 'Dish / meal',
      dishHint: 'Add ingredients with your own amounts — the total shows calories for the whole dish.',
      dishEmpty: 'Nothing added yet. Pick a product and enter an amount.',
      remove: 'Remove',
      dishTotal: 'Total',
      noResults: 'No matching product. Try another name or brand.',
      searching: 'searching the catalog…',
      sourceLocal: 'YullFit table',
      sourceCatalog: 'product catalog',
      clearDish: 'Clear dish',
      amount: 'Amount',
      selected: 'Selected product',
      serving: 'Serving',
      daySummary: 'Daily summary',
      eatenOfGoal: 'eaten / goal',
      macroBelowTarget: 'below target',
      macroInRange: 'in range',
      macroAboveTarget: 'above target',
      fiber: 'Fiber',
      microsTitle: 'Vitamins and minerals',
      microsHint: 'Typical micronutrient values — expand to see the details.',
      microsDayHint: 'Total vitamins and minerals from this day’s meals — expand to see the details.',
      minerals: 'Minerals',
      vitamins: 'Vitamins',
      sodium: 'Sodium',
      potassium: 'Potassium',
      calcium: 'Calcium',
      magnesium: 'Magnesium',
      iron: 'Iron',
      zinc: 'Zinc',
      vitaminA: 'Vitamin A',
      vitaminC: 'Vitamin C',
      vitaminD: 'Vitamin D',
      vitaminE: 'Vitamin E',
      vitaminB1: 'Vitamin B1',
      vitaminB2: 'Vitamin B2',
      vitaminB3: 'Vitamin B3',
      vitaminB6: 'Vitamin B6',
      vitaminB9: 'Folate',
      vitaminB12: 'Vitamin B12',
      addTo: 'Add to',
      addToMeal: 'Add to meal',
      mealEmpty: 'Nothing added yet.',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      today: 'Today',
      savingDiary: 'Saving…',
      savedDiary: 'Saved to diary',
      saveError: 'Could not save meals. Try again.',
      loadingDay: 'Loading day…',
      history: 'History',
      historyWeek: 'Week',
      historyMonth: 'Month',
      weekTotal: 'Week total',
      monthTotal: 'Month total',
      avgPerDay: 'Daily average',
      noHistory: 'No saved meals in this period yet.',
      stepsLabel: 'How to add a product',
      step1Title: 'Choose a product',
      step1Hint: 'Type a name and tap a row in the list.',
      step2Title: 'Set the portion',
      step2Hint: 'Enter your amount in grams, pieces, or ml.',
      step3Title: 'Add to a meal',
      step3Hint: 'Pick breakfast, lunch, or another meal, then add.',
      tabDay: 'My day',
      tabProducts: 'Product table',
      tabRecipes: 'Quick recipes',
      tabHistory: 'History',
      historyDay: 'Day',
      addProduct: 'Add product',
      details: 'Details',
      hideDetails: 'Hide',
      dayClosed: 'Day closed — view only.',
      dayFuture: 'This day has not started yet.',
      addDate: 'Date',
      productsTitle: 'Product table',
      avgCalories: 'Average calories',
      avgProtein: 'Average protein',
      avgCarbs: 'Average carbs',
      avgFat: 'Average fat',
      daysLogged: 'Days logged',
      closePanel: 'Close',
      addingTo: 'Adding to',
      proteinShort: 'P',
      carbsShort: 'C',
      fatShort: 'F',
      prevWeek: 'Previous week',
      nextWeek: 'Next week',
      goToToday: 'Go to today',
      meals: {
        breakfast: 'Breakfast',
        snack: '2nd breakfast',
        lunch: 'Lunch',
        meal2: 'Snack',
        meal3: 'Other',
        dinner: 'Dinner',
      },
    },
  },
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
    note: {
      title: 'Free\nfood diary\nafter you sign up!',
      items: ['Calories', 'Macros and micros', 'Day, week and month summary'],
    },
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
    repsTitle: 'Registered with REPs Poland',
    repsRole: 'Gym Instructor and Fitness Trainer (EQF 3)',
    repsVerify: 'View register entry →',
    repsAlt: 'REPs Poland logo',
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
    homePrompt: 'Not sure where to start? Write to me — we will pick the best way to begin.',
    homeCta: 'Go to contact',
  },
  footer: '© 2026 YullFit — training, nutrition and healthy habits in Cyprus.',
  altHero: 'Yuliia — personal trainer YullFit',
  altPortrait: 'Yuliia — YullFit',
};

const ru: LandingCopy = {
  nav: { signup: 'Регистрация', login: 'Войти', book: 'Записаться на консультацию', logout: 'Выйти' },
  mobileNav: { home: 'Главная', programs: 'Программы', contact: 'Контакт', account: 'Кабинет' },
  infoBar: {
    lead: 'Бесплатный дневник питания после регистрации',
    rest: 'Контролируйте каждый приём пищи, калории, макро и микро',
  },
  office: {
    title: 'Кабинет клиента',
    subtitle: 'Войдите или создайте аккаунт, чтобы открыть панель.',
    loginTab: 'Войти',
    signupTab: 'Регистрация',
    email: 'Эл. почта',
    password: 'Пароль',
    firstName: 'Имя',
    lastName: 'Фамилия',
    phone: 'Номер телефона',
    phoneDial: 'Код страны',
    phoneSearch: 'Поиск страны или кода',
    phoneRequired: 'Номер телефона обязателен',
    phoneInvalid: 'Некорректный номер телефона',
    passwordConfirm: 'Повторите пароль',
    passwordHint: 'Минимум 8 символов',
    loginSubmit: 'Войти',
    signupSubmit: 'Создать аккаунт',
    loginError: 'Не удалось войти. Проверьте данные и попробуйте снова.',
    signupError: 'Регистрация не удалась',
    loggingIn: 'Вход…',
    signingUp: 'Создание аккаунта…',
    haveAccount: 'Уже есть аккаунт?',
    noAccount: 'Ещё нет аккаунта?',
    showPassword: 'Показать',
    hidePassword: 'Скрыть',
    passwordMismatch: 'Пароли не совпадают.',
    termsPrefix: 'Я принимаю ',
    termsLink: 'Правила пользования YullFit',
    termsSuffix: '.',
    privacyPrefix: 'Я ознакомился/ознакомилась с ',
    privacyLink: 'Политикой конфиденциальности YullFit',
    privacySuffix: '.',
    legalRequired: 'Чтобы создать аккаунт, примите Правила и подтвердите, что ознакомились с Политикой конфиденциальности.',
    termsRequired: 'Чтобы создать аккаунт, примите Правила пользования YullFit.',
    privacyRequired: 'Чтобы создать аккаунт, подтвердите, что ознакомились с Политикой конфиденциальности.',
  },
  panel: {
    title: 'Кабинет клиента',
    eyebrow: 'Работа с Юлией',
    hello: 'Привет',
    subtitle: 'Здесь карта замеров, таблица калорий, запись на персональную тренировку в календаре и переписка с Юлией.',
    overview: {
      signatureLine1: 'Лучшая',
      signatureLine2: 'версия тебя',
      quickPreview: 'Быстрый обзор',
      nextTraining: 'Ближайшая тренировка',
      nextTrainingEmpty: 'Нет запланированной тренировки',
      personalTraining: 'Персональная тренировка',
      today: 'Сегодня',
      lastMeasure: 'Последний замер',
      lastMeasureEmpty: 'Добавьте первый замер',
      newMessage: 'Новое сообщение',
      fromCoach: 'от Юлии',
      noNewMessages: 'Нет новых сообщений',
      footerLeft: 'Здоровье · Движение · Баланс',
      footerRight: 'YullFit — больше, чем тренировка',
    },
    home: 'На главную',
    empty: 'Пока пусто — заполните, когда будете готовы.',
    save: 'Сохранить',
    saving: 'Сохранение…',
    savedCard: 'Карта сохранена в истории — замеры и фото на месте.',
    send: 'Отправить',
    you: 'Вы',
    coachName: 'Юлия',
    coachStatus: 'Персональный тренер • online',
    latestNote: 'Сообщение от Юлии',
    upcomingLabel: 'Ближайшая тренировка',
    upcomingToday: 'Сегодня в {time} у тебя забронирована персональная тренировка.',
    upcomingTomorrow: 'Завтра в {time} у тебя забронирована персональная тренировка.',
    upcomingLater: '{when} в {time} у тебя забронирована персональная тренировка.',
    upcomingOpenCalendar: 'Открыть календарь',
    availableSlotsLabel: 'Свободные слоты',
    availableSlotsOne: 'В календаре есть свободный слот: {when} в {time}.',
    availableSlotsMany: 'В календаре {count} свободных слотов. Ближайший: {when} в {time}.',
    availableSlotsWhenToday: 'сегодня',
    availableSlotsWhenTomorrow: 'завтра',
    availableSlotsCta: 'Записаться на тренировку',
    newCoachMessageLabel: 'Новое сообщение',
    newCoachMessage: 'Юлия написала вам.',
    newCoachMessageCta: 'Открыть чат',
    newCoachMessageBadge: 'Новое',
    freeNutritionBadge: 'Бесплатно',
    emptyCoach: 'Напишите, как вы себя чувствуете или о чём хотите спросить. Юлия ответит здесь.',
    message: 'Сообщение',
    messagePlaceholder: 'Напишите сообщение Юлии...',
    coachHint: 'Чат в обе стороны. Сообщения от вас и от Юлии — в одном месте.',
    cardHint: 'Заполните замеры и фото фигуры. Карту можно добавлять много раз — каждая остаётся в истории. Цели и ограничения по упражнениям необязательны и находятся на этой же странице.',
    briefHint: 'Цели и ограничения по упражнениям — чтобы план подстроился под вас, а не наоборот.',
    calorieHint: 'Мой день, таблица продуктов и история — три отдельных экрана, без длинной прокрутки.',
    calendarHint: 'Календарь нужен для записи на персональные тренировки. Когда Юлия откроет доступ, здесь появятся свободные слоты, которые можно забронировать.',
    ebookHint: 'Здесь появятся пищевые ebook от Юлии — рационы, рецепты и короткие гиды по спокойному питанию.',
    comingSoonBadge: 'В подготовке',
    onlineCoachingUnavailable: 'Online Coaching в подготовке.',
    onlineCoachingHint: 'Этот раздел пока доступен только команде YullFit. Премиум-модуль появится здесь на следующем этапе.',
    onlineCoachingPlaceholder: 'Online Coaching — панель в подготовке.',
    settingsHint: 'Смените фото профиля или пароль аккаунта. Новый пароль: минимум 8 символов.',
    ebooksComingSoon: {
      badge: 'В подготовке',
      title: 'Пищевые ebook уже скоро',
      body: 'Готовлю для вас материалы в основном про питание: рационы, fit-рецепты и короткие гиды, которые дополнят таблицу калорий.',
      topicsTitle: 'Что здесь появится',
      topics: [
        { title: 'Рационы', desc: 'Готовые планы питания на несколько дней, с калориями и простыми заменами.' },
        { title: 'Fit-рецепты', desc: 'Сладости и повседневные блюда — без лишней возни и с понятным макро.' },
        { title: 'Гиды', desc: 'Короткие материалы об осознанном питании, к которым можно возвращаться в своём темпе.' },
      ],
    },
    name: 'Имя',
    date: 'Дата замера',
    measureCol: 'Измерение',
    valueCol: 'Значение',
    changeCol: 'Изменение',
    historyTitle: 'История карт',
    newCard: 'Новая карта',
    editingHint: 'Вы редактируете сохранённую карту. Изменение останется в истории на эту дату.',
    historyEmpty: 'Карт пока нет — заполните замеры и фото, затем сохраните.',
    historyMeasures: 'замеры',
    historyPhotos: 'фото',
    rows: {
      weight: 'Вес (кг)',
      chest: 'Грудь (см)',
      waist: 'Талия — самое узкое место (см)',
      abdomen: 'Живот — на уровне пупка (см)',
      hips: 'Бёдра — самое широкое место (см)',
      glutes: 'Ягодицы — самое широкое место (см)',
      thighR: 'Правое бедро (см)',
      thighL: 'Левое бедро (см)',
      calfR: 'Правая икра (см)',
      calfL: 'Левая икра (см)',
      armR: 'Правая рука (см)',
      armL: 'Левая рука (см)',
    },
    photosTitle: 'Фотографии фигуры',
    photoFront: 'Спереди',
    photoRight: 'Справа',
    photoBack: 'Сзади',
    photoLeft: 'Слева',
    guidelinesTitle: 'Правила измерений',
    guidelines:
      'Измеряйте утром до еды, в похожих условиях. Сантиметр прилегает, но не сдавливает кожу. Всегда одни и те же точки. Новую карту можно добавить в любой момент — предыдущие остаются в истории.',
    goalsLabel: 'Какие у вас цели?',
    goalsPlaceholder: 'Например: вернуться к регулярности, укрепить спину, увереннее чувствовать себя в теле…',
    restrictionsLabel: 'Ограничения по упражнениям',
    restrictionsPlaceholder: 'Травмы, боль, чего избегать, беременность, операции, рекомендации врача…',
    briefOptional: 'Необязательно',
    briefFilled: 'Заполнено',
    savedBrief: 'Цели и ограничения сохранены.',
    briefSaveError: 'Не удалось сохранить. Попробуйте ещё раз через минуту.',
    healthConsentLabel:
      'Я даю явное согласие на обработку предоставленных мной данных о здоровье в целях адаптации тренировок и обслуживания моего профиля YullFit.',
    healthConsentNote: 'Согласие является добровольным и может быть отозвано.',
    healthConsentPrivacyLink: 'Политика конфиденциальности',
    healthConsentRequired: 'Чтобы сохранить сведения о здоровье, отметьте согласие на их обработку.',
    healthConsentGoalsSaved: 'Цели сохранены. Чтобы сохранить сведения о здоровье, отметьте согласие на их обработку.',
    healthConsentActive: 'Согласие на обработку данных о здоровье действует.',
    healthConsentWithdraw: 'Отозвать согласие',
    healthConsentWithdrawn: 'Согласие отозвано. Новые сведения о здоровье сохраняться не будут.',
    healthConsentWithdrawConfirm:
      'Отозвать согласие? Новые сведения о здоровье сохраняться не будут. Ранее сохранённые данные останутся в профиле.',
    healthConsentWithdrawError: 'Не удалось отозвать согласие. Попробуйте ещё раз через минуту.',
    nav: {
      overview: 'Обзор',
      calendar: 'Календарь',
      card: 'Карта замеров',
      calories: 'Дневник питания',
      onlineCoaching: 'Online Coaching',
      coach: 'Чат с Юлией',
      settings: 'Настройки',
      more: 'Ещё',
    },
    mobileNav: {
      home: 'Главная',
      calendar: 'Календарь',
      calories: 'Калории',
      coach: 'Тренер',
      more: 'Ещё',
    },
    chrome: {
      notifications: 'Уведомления',
      notificationsAria: 'Уведомления',
      notificationsEmpty: 'Нет новых уведомлений.',
      dismissNotification: 'Удалить уведомление',
      seeAll: 'Смотреть все',
      coachMessageTitle: 'Новое сообщение от Юлии',
      freeSlotTitle: 'Новый свободный слот',
      bookingChangeTitle: 'Изменение брони',
      bookingChangeBody: 'Отменено: {when}',
      profile: 'Мой профиль',
      adminPanel: 'Панель администратора',
      accountMenuAria: 'Меню аккаунта',
      logout: 'Выйти',
    },
    tiles: {
      calendar: { title: 'Календарь тренировок', desc: 'Свободные слоты от Юлии — выберите время и забронируйте персональную тренировку.' },
      card: { title: 'Карта замеров', desc: 'Вес, обхваты, фото — и по желанию цели и ограничения по упражнениям.' },
      brief: { title: 'Цели и ограничения', desc: 'Чего хотите и чего упражнения не должны затрагивать.' },
      calories: { title: 'Дневник питания', desc: 'Контролируй питание, калории, макро- и микроэлементы в одном месте.' },
      onlineCoaching: {
        title: 'Online Coaching',
        desc: 'Индивидуальный онлайн-коучинг — функция ещё в подготовке.',
      },
      coach: { title: 'Чат с Юлией', desc: 'Напишите и получите ответ в одной переписке.' },
      settings: { title: 'Настройки', desc: 'Фото профиля и пароль аккаунта — в одном месте.' },
    },
    settings: {
      currentPassword: 'Текущий пароль',
      newPassword: 'Новый пароль',
      confirmPassword: 'Повторите новый пароль',
      passwordHint: 'Минимум 8 символов',
      showPassword: 'Показать',
      hidePassword: 'Скрыть',
      submit: 'Сменить пароль',
      saving: 'Сохраняю…',
      saved: 'Пароль изменён.',
      mismatch: 'Новые пароли не совпадают.',
      errorWrong: 'Текущий пароль указан неверно.',
      errorWeak: 'Новый пароль должен содержать минимум 8 символов.',
      errorSame: 'Новый пароль должен отличаться от текущего.',
      errorMissing: 'Заполните все поля.',
      errorGeneric: 'Не удалось сменить пароль. Попробуйте ещё раз через минуту.',
      errorDemo: 'Смена пароля доступна после входа в настоящий аккаунт.',
      avatarTitle: 'Фото профиля',
      avatarHint: 'Это фото появится миниатюрой рядом с вашим именем в кабинете. JPG, PNG или WebP, до 5 МБ.',
      avatarChoose: 'Выбрать фото',
      avatarChange: 'Сменить фото',
      avatarRemove: 'Удалить',
      avatarUploading: 'Загрузка…',
      avatarSaved: 'Фото профиля сохранено.',
      avatarRemoved: 'Фото профиля удалено.',
      avatarErrorType: 'Можно загружать только изображения (JPG, PNG, WebP).',
      avatarErrorSize: 'Файл слишком большой — максимум 5 МБ.',
      avatarErrorUpload: 'Не удалось сохранить фото. Попробуйте ещё раз.',
    },
    calendar: {
      prev: 'Предыдущий месяц',
      next: 'Следующий месяц',
      today: 'Сегодня',
      weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      add: 'Добавить тренировку',
      edit: 'Изменить',
      delete: 'Удалить',
      cancel: 'Отмена',
      titleLabel: 'Название тренировки',
      titlePlaceholder: 'Например: ноги, кардио, тренировка с Юлией…',
      timeLabel: 'Время (необязательно)',
      notesLabel: 'Заметка',
      notesPlaceholder: 'Упражнения, подходы, место — коротко, как удобно.',
      fromCoach: 'От Юлии',
      yours: 'Ваша запись',
      fromClient: 'Запись клиентки',
      lockedHint: 'Эту тренировку добавила Юлия — можно посмотреть, но нельзя изменить.',
      lockedClientHint: 'Эту запись добавила клиентка — можно посмотреть, но нельзя изменить.',
      emptyDay: 'На этот день тренировки ещё нет.',
      saved: 'Тренировка сохранена в календаре.',
      deleted: 'Тренировка удалена из календаря.',
      confirmDelete: 'Удалить эту тренировку из календаря?',
      missing: 'Укажите название тренировки.',
    },
    personalCalendar: {
      title: 'Календарь Юлии',
      hint: 'Введите человека — сразу увидите, оплатил ли он, сколько уже тренировок, время, день и какой это тренинг. Это видите только вы.',
      add: 'Добавить тренировку',
      titleLabel: 'Название',
      titlePlaceholder: 'Например: Анна Ковальская',
      notesPlaceholder: 'Упражнения, место, напоминание — коротко, как удобно.',
      yours: 'Запись',
      emptyDay: 'На этот день тренировки ещё нет.',
      saved: 'Тренировка сохранена в календаре.',
      deleted: 'Тренировка удалена из календаря.',
      confirmDelete: 'Удалить эту тренировку из календаря?',
      missing: 'Укажите имя и фамилию.',
      personLabel: 'Человек',
      personPlaceholder: 'Выберите из истории или введите нового человека…',
      trainingTypeLabel: 'Какая тренировка',
      trainingTypePlaceholder: 'Например: персональная, ноги, верх, кардио…',
      paidLabel: 'Оплата',
      paidYes: 'Оплачено',
      paidNo: 'Не оплачено',
      sessionsLabel: 'Сколько тренировок уже',
      packageLabel: 'Абонемент',
      packageNone: 'Без абонемента',
      dayLabel: 'День',
      personNew: 'Новый человек — заполните оплату, число тренировок и тип.',
      personKnown: 'У {name} уже {count} тренировок в календаре.',
      remaining: 'Осталось {count} из {total}.',
      remainingAfter: 'После этой тренировки останется {count}.',
      sessionOf: 'Тренировка {done} из {total}',
      lastVisit: 'Последний раз: {when}{paid}{type}',
      historyHint: 'Нажмите поле — подскажу людей, уже записанных в этот календарь.',
    },
    booking: {
      title: 'Персональная тренировка',
      hint: 'Юлия открывает здесь свободные слоты. Выберите время и забронируйте — отмена возможна минимум за 12 часов.',
      adminTitle: 'Слоты персональных тренировок',
      adminHint: 'Нажмите день в календаре и выберите часы свободных слотов. Забронированные слоты удалить нельзя.',
      permissionLabel: 'Может бронировать персональные тренировки',
      permissionHint: 'Только после включения этой опции клиентка увидит свободные слоты в календаре и сможет записаться.',
      available: 'Свободно',
      booked: 'Забронировано',
      bookedBy: 'Забронировала',
      book: 'Забронировать',
      booking: 'Бронирую…',
      bookedOk: 'Слот забронирован.',
      cancelBooking: 'Отменить бронь',
      confirmCancel: 'Отменить эту бронь? Слот снова станет свободным.',
      cancelled: 'Бронь отменена.',
      addSlot: 'Добавить свободный слот',
      timeRequired: 'Время',
      slotAdded: 'Свободный слот добавлен.',
      slotDeleted: 'Слот удалён.',
      confirmDeleteSlot: 'Удалить этот слот из календаря?',
      confirmRelease: 'Освободить слот? Бронь клиентки будет отменена.',
      release: 'Освободить слот',
      emptySlots: 'На этот день свободных слотов ещё нет.',
      tooLate: 'Бронь можно отменить минимум за 12 часов до тренировки.',
      alreadyBooked: 'Этот слот уже занят.',
      forbidden: 'У вас нет права бронировать персональные тренировки.',
      pastSlot: 'Прошедший слот забронировать нельзя.',
      duplicateSlot: 'Такой слот уже есть.',
      missingTime: 'Укажите время слота.',
      badge: 'PT',
    },
    chatAccess: {
      permissionLabel: 'Чат с Юлией',
      permissionHint: 'Позволяет пользователю писать напрямую Юлии.',
      statusOn: 'Доступ активен',
      statusOff: 'Нет доступа',
      denied: 'У вас нет доступа к чату с Юлией.',
    },
    calorieTable: {
      searchLabel: 'Поиск продукта',
      searchPlaceholder: 'Например: яйцо, рис, куриная грудка, Coca-Cola…',
      results: 'Результаты на 100 г',
      product: 'Продукт',
      per100: 'на 100 г',
      portion: 'Ваша порция',
      forPortion: 'На эту порцию',
      grams: 'г',
      pieces: 'шт',
      ml: 'мл',
      kcal: 'Калории',
      protein: 'Белки',
      carbs: 'Углеводы',
      fat: 'Жиры',
      sugar: 'Сахара',
      addToDish: 'Добавить в блюдо',
      dishTitle: 'Блюдо / приём пищи',
      dishHint: 'Добавьте ингредиенты со своими граммовками — сумма покажет калории всего блюда.',
      dishEmpty: 'Пока ничего не добавлено. Выберите продукт и укажите количество.',
      remove: 'Удалить',
      dishTotal: 'Итого',
      noResults: 'Такого продукта нет. Попробуйте другое название или бренд.',
      searching: 'ищу в каталоге…',
      sourceLocal: 'таблица YullFit',
      sourceCatalog: 'каталог продуктов',
      clearDish: 'Очистить блюдо',
      amount: 'Количество',
      selected: 'Выбранный продукт',
      serving: 'Порция',
      daySummary: 'Итог дня',
      eatenOfGoal: 'съедено / цель',
      macroBelowTarget: 'ниже цели',
      macroInRange: 'в норме',
      macroAboveTarget: 'выше цели',
      fiber: 'Клетчатка',
      microsTitle: 'Витамины и минералы',
      microsHint: 'Типичные значения микронутриентов — разверните, чтобы увидеть детали.',
      microsDayHint: 'Сумма витаминов и минералов из приёмов пищи за день — разверните, чтобы увидеть детали.',
      minerals: 'Минералы',
      vitamins: 'Витамины',
      sodium: 'Натрий',
      potassium: 'Калий',
      calcium: 'Кальций',
      magnesium: 'Магний',
      iron: 'Железо',
      zinc: 'Цинк',
      vitaminA: 'Витамин A',
      vitaminC: 'Витамин C',
      vitaminD: 'Витамин D',
      vitaminE: 'Витамин E',
      vitaminB1: 'Витамин B1',
      vitaminB2: 'Витамин B2',
      vitaminB3: 'Витамин B3',
      vitaminB6: 'Витамин B6',
      vitaminB9: 'Фолиевая кислота',
      vitaminB12: 'Витамин B12',
      addTo: 'Добавить в',
      addToMeal: 'Добавить в приём пищи',
      mealEmpty: 'Пока ничего нет.',
      prevDay: 'Предыдущий день',
      nextDay: 'Следующий день',
      today: 'Сегодня',
      savingDiary: 'Сохраняю…',
      savedDiary: 'Сохранено в дневнике',
      saveError: 'Не удалось сохранить приёмы пищи. Попробуйте ещё раз.',
      loadingDay: 'Загружаю день…',
      history: 'История',
      historyWeek: 'Неделя',
      historyMonth: 'Месяц',
      weekTotal: 'Сумма недели',
      monthTotal: 'Сумма месяца',
      avgPerDay: 'Среднее за день',
      noHistory: 'За этот период ещё нет сохранённых приёмов пищи.',
      stepsLabel: 'Как добавить продукт',
      step1Title: 'Выберите продукт',
      step1Hint: 'Введите название и нажмите строку в списке.',
      step2Title: 'Укажите граммовку',
      step2Hint: 'Задайте свою порцию в граммах, штуках или мл.',
      step3Title: 'Добавьте в приём пищи',
      step3Hint: 'Выберите завтрак, обед или другой приём пищи и добавьте.',
      tabDay: 'Мой день',
      tabProducts: 'Таблица продуктов',
      tabRecipes: 'Быстрые рецепты',
      tabHistory: 'История',
      historyDay: 'День',
      addProduct: 'Добавить продукт',
      details: 'Подробнее',
      hideDetails: 'Скрыть',
      dayClosed: 'День завершён — только просмотр.',
      dayFuture: 'Этот день ещё не наступил.',
      addDate: 'Дата',
      productsTitle: 'Таблица продуктов',
      avgCalories: 'Средние калории',
      avgProtein: 'Средние белки',
      avgCarbs: 'Средние углеводы',
      avgFat: 'Средние жиры',
      daysLogged: 'Записанные дни',
      closePanel: 'Закрыть',
      addingTo: 'Добавляете в',
      proteinShort: 'Б',
      carbsShort: 'У',
      fatShort: 'Ж',
      prevWeek: 'Предыдущая неделя',
      nextWeek: 'Следующая неделя',
      goToToday: 'Перейти к сегодня',
      meals: {
        breakfast: 'Завтрак',
        snack: 'Второй завтрак',
        lunch: 'Обед',
        meal2: 'Перекус',
        meal3: 'Другое',
        dinner: 'Ужин',
      },
    },
  },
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
    note: {
      title: 'Бесплатный\nдневник питания\nпосле регистрации!',
      items: ['Калории', 'Макро и микро', 'Итоги дня, недели и месяца'],
    },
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
    repsTitle: 'Зарегистрирована в REPs Polska',
    repsRole: 'Инструктор тренажёрного зала и фитнес-тренер (EQF 3)',
    repsVerify: 'Смотреть запись в реестре →',
    repsAlt: 'Логотип REPs Polska',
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
    homePrompt: 'Не знаешь, с чего начать? Напиши — подберём формат после короткого разговора.',
    homeCta: 'Перейти к контакту',
  },
  footer: '© 2026 YullFit — тренировки, питание и здоровые привычки на Кипре.',
  altHero: 'Юлия — персональный тренер YullFit',
  altPortrait: 'Юлия — YullFit',
};

const copies: Record<LandingLang, LandingCopy> = { pl, en, ru };

export function getLandingCopy(lang: LandingLang): LandingCopy {
  return copies[lang];
}
