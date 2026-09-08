import type { LandingLang } from './landing-locale';
import type { TermsCopy } from './terms-copy';

/*
 * TODO(legal): uzupełnić formalne dane administratora (imię / nazwa, dane kontaktowe,
 * ewentualnie firma), gdy zostaną zatwierdzone. Nie wpisywać fikcyjnego adresu, NIP, VAT.
 * TODO(legal): kompletne usuwanie / anonimizacja przy usunięciu konta (m.in. zdjęcia, logi, Telegram).
 * TODO(legal): decyzja biznesowa i prawna o wieku minimalnym — w kodzie nie ma bramki wieku.
 * TODO(legal): potwierdzić lokalizację przetwarzania u Vercel / Neon / Telegram i ewentualne zabezpieczenia transferu.
 * TODO(legal): ujednolicić publiczny e-mail kontaktowy (landing vs /kontakt).
 */

const pl: TermsCopy = {
  title: 'Polityka prywatności YullFit',
  intro:
    'YullFit jest platformą internetową, która pomaga organizować treningi, odżywianie i pozostałe funkcje panelu. Ta polityka wyjaśnia, jakie dane osobowe mogą być przetwarzane, gdy korzystasz z serwisu — na podstawie tego, jak YullFit działa dzisiaj.',
  updated: 'Ostatnia aktualizacja: 7 września 2026',
  backHome: 'Wróć na stronę główną',
  linkLabel: 'Polityka prywatności',
  sections: [
    {
      title: '1. Informacje ogólne',
      blocks: [
        {
          type: 'p',
          text: 'Polityka dotyczy przetwarzania danych osobowych w związku z korzystaniem z YullFit: strony publicznej, konta, panelu użytkownika oraz kontaktu z serwisem.',
        },
        {
          type: 'p',
          text: 'Administratorem danych w rozumieniu RODO jest osoba prowadząca serwis YullFit. Pełne dane identyfikacyjne administratora zostaną uzupełnione na tej stronie, gdy zostaną formalnie ustalone. Nie podajemy tu fikcyjnych danych firmy, adresu ani numerów rejestrowych.',
        },
      ],
    },
    {
      title: '2. Jakie dane mogą być przetwarzane',
      blocks: [
        {
          type: 'p',
          text: 'Przetwarzamy tylko dane, które wynikają z działania serwisu. W zależności od tego, z jakich funkcji korzystasz, mogą to być:',
        },
        {
          type: 'ul',
          items: [
            'dane konta: adres e-mail, imię, nazwisko, numer telefonu oraz hasło w postaci uniemożliwiającej jego odczytanie',
            'dane potrzebne do utrzymania zalogowania, w tym plik cookie sesji',
            'wybrany język interfejsu, zapisywany m.in. w pliku cookie',
            'dane z dziennika żywieniowego: produkty, posiłki, ilości, kalorie, wartości odżywcze oraz historia i podsumowania',
            'pomiary ciała, takie jak waga i obwody, zdjęcia sylwetki oraz zdjęcie profilowe, jeśli je dodasz',
            'cele i zastrzeżenia do ćwiczeń, jeśli je wpiszesz',
            'dane rezerwacji treningów: termin, status rezerwacji oraz powiązanie z kontem',
            'treść wiadomości w czacie z trenerem',
            'dane z formularza kontaktowego lub zgłoszenia: imię, e-mail albo telefon oraz treść wiadomości',
            'wyniki quizów i postępy w materiałach edukacyjnych, jeśli z nich korzystasz',
            'informacje potrzebne do działania i bezpieczeństwa serwisu, na przykład zapisy związane z logowaniem i rejestracją',
          ],
        },
        {
          type: 'p',
          text: 'Nie zbieramy w tym serwisie danych płatniczych. Nie prowadzimy też własnego śledzenia marketingowego ani nie korzystamy z zewnętrznych narzędzi analitycznych.',
        },
      ],
    },
    {
      title: '3. Dane, które mogą dotyczyć zdrowia',
      blocks: [
        {
          type: 'p',
          text: 'Niektóre pola w YullFit są dobrowolne, ale mogą zawierać informacje o zdrowiu. Chodzi zwłaszcza o zastrzeżenia do ćwiczeń, w których można wpisać m.in. urazy, ból, przeciwwskazania, ciążę, operacje albo zalecenia lekarza. Podobne informacje mogą pojawić się także w czacie, w wiadomości kontaktowej albo na zdjęciach sylwetki.',
        },
        {
          type: 'p',
          text: 'Takie informacje, jeśli je podasz, mogą stanowić dane szczególnej kategorii dotyczące zdrowia. Wymagają szczególnej ochrony. Dziennik żywieniowy oraz pomiary ciała są danymi osobowymi związanymi ze stylem życia i formą; same w sobie nie są automatycznie dokumentacją medyczną, ale również traktujemy je ostrożnie.',
        },
        {
          type: 'p',
          text: 'Jeśli chcesz zapisać zastrzeżenia do ćwiczeń, YullFit prosi o osobną, wyraźną zgodę na przetwarzanie podanych przez Ciebie danych dotyczących zdrowia. Zgoda jest dobrowolna i możesz ją wycofać w tym samym miejscu. Wycofanie zgody nie usuwa automatycznie wcześniej zapisanych informacji zdrowotnych.',
        },
      ],
    },
    {
      title: '4. Cele przetwarzania',
      blocks: [
        {
          type: 'p',
          text: 'Dane przetwarzamy po to, żeby serwis mógł działać zgodnie z tym, o co prosisz:',
        },
        {
          type: 'ul',
          items: [
            'utworzenie i obsługa konta oraz logowanie',
            'udostępnienie funkcji panelu YullFit',
            'prowadzenie dziennika żywieniowego oraz przechowywanie historii posiłków',
            'przechowywanie pomiarów, zdjęć postępu i zdjęcia profilowego',
            'obsługa kalendarza i rezerwacji terminów treningowych',
            'komunikacja z trenerem oraz obsługa zgłoszeń z formularza kontaktowego',
            'powiadamianie osoby prowadzącej serwis o nowych wiadomościach i rezerwacjach',
            'utrzymanie bezpieczeństwa i prawidłowego działania serwisu',
          ],
        },
      ],
    },
    {
      title: '5. Podstawy prawne',
      blocks: [
        {
          type: 'p',
          text: 'Nie przypisujemy całego przetwarzania do zgody. Tam, gdzie jest to uzasadnione stanem serwisu, rozróżniamy:',
        },
        {
          type: 'ul',
          items: [
            'świadczenie usługi na Twoje żądanie — konto, logowanie, dziennik, pomiary, kalendarz, czat i kontakt są przetwarzane dlatego, że sam z tych funkcji korzystasz',
            'uzasadniony interes w zakresie bezpieczeństwa serwisu, ograniczenia nadużyć oraz obsługi administracyjnej rezerwacji i wiadomości',
            'zgoda — osobna, wyraźna zgoda na przetwarzanie danych dotyczących zdrowia, gdy zapisujesz zastrzeżenia do ćwiczeń',
          ],
        },
        {
          type: 'p',
          text: 'Nie powołujemy się na obowiązek prawny w zakresie rozliczeń podatkowych ani na marketing, ponieważ serwis nie prowadzi płatności online ani kampanii reklamowych opartych o Twoje dane.',
        },
      ],
    },
    {
      title: '6. Odbiorcy danych i usługi zewnętrzne',
      blocks: [
        {
          type: 'p',
          text: 'Dane mogą być przekazywane podmiotom wspierającym działanie YullFit, w szczególności dostawcom hostingu, infrastruktury bazodanowej oraz usług technicznych.',
        },
        {
          type: 'p',
          text: 'YullFit korzysta obecnie m.in. z usług Vercel i Neon. W przypadku powiadomień administracyjnych i komunikacji związanej z wiadomościami lub rezerwacjami ograniczony zakres danych może być przetwarzany również za pośrednictwem Telegram.',
        },
        {
          type: 'p',
          text: 'Przy korzystaniu z wyszukiwarki produktów zapytania mogą być przekazywane do Open Food Facts bez danych identyfikujących konto użytkownika.',
        },
        {
          type: 'p',
          text: 'Dostęp do danych w panelu administracyjnym ma osoba prowadząca YullFit wyłącznie w zakresie niezbędnym do obsługi użytkowników, rezerwacji, wiadomości oraz zapewnienia bezpieczeństwa serwisu.',
        },
        {
          type: 'p',
          text: 'Dane nie są przekazywane do zewnętrznych systemów płatności, newsletterów ani narzędzi analitycznych, jeżeli takie usługi nie są aktywnie wykorzystywane w YullFit.',
        },
      ],
    },
    {
      title: '7. Przekazywanie danych poza Europejski Obszar Gospodarczy',
      blocks: [
        {
          type: 'p',
          text: 'Niektóre z powyższych usług mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym. Może to dotyczyć w szczególności hostingu, bazy danych oraz Telegram. Dokładna lokalizacja zależy od infrastruktury danego dostawcy.',
        },
        {
          type: 'p',
          text: 'Nie zapewniamy więc, że wszystkie dane pozostają wyłącznie w EOG, i nie opisujemy tu zabezpieczeń transferu, których nie zweryfikowaliśmy u dostawców.',
        },
      ],
    },
    {
      title: '8. Okres przechowywania',
      blocks: [
        {
          type: 'p',
          text: 'Dane konta i dane związane z funkcjami panelu przechowujemy przez okres korzystania z konta. Dłużej mogą być przechowywane tylko wtedy, gdy wymaga tego prawo albo gdy jest to konieczne do ochrony roszczeń lub bezpieczeństwa serwisu.',
        },
        {
          type: 'p',
          text: 'Możesz zgłosić prośbę o usunięcie konta lub danych, korzystając z danych kontaktowych wskazanych w serwisie. YullFit nie oferuje obecnie samodzielnego usunięcia wszystkich danych z poziomu konta. Część informacji — na przykład już wysłane powiadomienia albo zapisy potrzebne do bezpieczeństwa — może pozostać u dostawców usług przez ich własne okresy przechowywania.',
        },
      ],
    },
    {
      title: '9. Twoje prawa',
      blocks: [
        {
          type: 'p',
          text: 'Zgodnie z RODO możesz żądać dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, a także — w przypadkach przewidzianych przepisami — wniesienia sprzeciwu i przeniesienia danych. Jeśli podstawą przetwarzania będzie zgoda, będziesz mógł ją wycofać. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania przed jej wycofaniem.',
        },
        {
          type: 'p',
          text: 'Żądania realizujemy przez kontakt wskazany w serwisie. Nie obiecujemy natychmiastowego, w pełni automatycznego usunięcia wszystkich danych, bo taka funkcja nie jest jeszcze dostępna w koncie. Przysługuje Ci też skarga do właściwego organu ochrony danych — w Polsce jest to Prezes Urzędu Ochrony Danych Osobowych.',
        },
      ],
    },
    {
      title: '10. Pliki cookies',
      blocks: [
        {
          type: 'p',
          text: 'YullFit używa plików cookie potrzebnych do zalogowania oraz do zapamiętania wybranego języka. Nie stosujemy cookie analitycznych ani marketingowych, a ta polityka nie jest osobną polityką cookies.',
        },
      ],
    },
    {
      title: '11. Bezpieczeństwo',
      blocks: [
        {
          type: 'p',
          text: 'Stosujemy środki bezpieczeństwa odpowiednie do charakteru serwisu. Dostęp do danych jest ograniczony do osób i systemów, które go potrzebują do działania YullFit. Hasła nie są przechowywane w postaci jawnej. Nie gwarantujemy jednak absolutnego bezpieczeństwa danych w internecie.',
        },
      ],
    },
    {
      title: '12. Osoby małoletnie',
      blocks: [
        {
          type: 'p',
          text: 'YullFit jest przeznaczony dla osób, które samodzielnie korzystają z konta i funkcji treningowo-żywieniowych. Serwis nie weryfikuje obecnie wieku użytkownika. Jeśli uważasz, że dane osoby małoletniej zostały podane bez odpowiedniej zgody, skontaktuj się z nami przez dane wskazane w serwisie.',
        },
      ],
    },
    {
      title: '13. Zmiany polityki',
      blocks: [
        {
          type: 'p',
          text: 'Polityka może być aktualizowana, gdy zmieni się sposób działania serwisu albo zakres przetwarzanych danych. Aktualna wersja jest publikowana na tej stronie. Data ostatniej aktualizacji jest podana na początku dokumentu.',
        },
      ],
    },
    {
      title: '14. Kontakt',
      blocks: [
        {
          type: 'p',
          text: 'W sprawach związanych z prywatnością i przetwarzaniem danych można skontaktować się za pomocą danych kontaktowych wskazanych w serwisie.',
        },
      ],
    },
  ],
};

const en: TermsCopy = {
  title: 'YullFit Privacy Policy',
  intro:
    'YullFit is an online platform that helps you organise training, nutrition, and the other features in the user panel. This policy explains what personal data may be processed when you use the service — based on how YullFit actually works today.',
  updated: 'Last updated: 7 September 2026',
  backHome: 'Back to the homepage',
  linkLabel: 'Privacy Policy',
  sections: [
    {
      title: '1. General information',
      blocks: [
        {
          type: 'p',
          text: 'This policy covers the processing of personal data in connection with using YullFit: the public website, your account, the user panel, and contact with the service.',
        },
        {
          type: 'p',
          text: 'The data controller under the GDPR is the person who operates the YullFit service. Full identifying details of the controller will be added to this page once they are formally established. We do not list a fictional company, address, or registration numbers here.',
        },
      ],
    },
    {
      title: '2. What data may be processed',
      blocks: [
        {
          type: 'p',
          text: 'We process only data that follows from how the service works. Depending on the features you use, this may include:',
        },
        {
          type: 'ul',
          items: [
            'account data: email address, first name, last name, phone number, and a password stored in a form that cannot be read back',
            'data needed to keep you signed in, including a session cookie',
            'the interface language, stored among other things in a cookie',
            'food-journal data: products, meals, amounts, calories, nutritional values, and history and summaries',
            'body measurements such as weight and circumferences, progress photos, and a profile photo if you add them',
            'goals and exercise restrictions if you enter them',
            'training-booking data: the date and time, booking status, and the link to your account',
            'the content of chat messages with the coach',
            'data from the contact or enquiry form: name, email or phone, and the message',
            'quiz results and progress in educational materials if you use them',
            'information needed to operate and secure the service, such as records related to sign-in and registration',
          ],
        },
        {
          type: 'p',
          text: 'This service does not collect payment data. We also do not run our own marketing tracking or use external analytics tools.',
        },
      ],
    },
    {
      title: '3. Data that may relate to health',
      blocks: [
        {
          type: 'p',
          text: 'Some fields in YullFit are optional, but they may contain health information. This applies especially to exercise restrictions, where you can enter injuries, pain, contraindications, pregnancy, surgery, or a doctor’s advice. Similar information may also appear in chat, in a contact message, or in progress photos.',
        },
        {
          type: 'p',
          text: 'If you provide such information, it may be special-category data concerning health. It requires particular protection. The food journal and body measurements are personal data related to lifestyle and fitness; they are not automatically medical records, but we still treat them carefully.',
        },
        {
          type: 'p',
          text: 'If you want to save exercise restrictions, YullFit asks for a separate, explicit consent to process the health data you provide. Consent is voluntary and you can withdraw it in the same place. Withdrawing consent does not automatically delete previously saved health information.',
        },
      ],
    },
    {
      title: '4. Purposes of processing',
      blocks: [
        {
          type: 'p',
          text: 'We process data so the service can do what you ask it to do:',
        },
        {
          type: 'ul',
          items: [
            'creating and running your account, and signing you in',
            'providing the YullFit panel features',
            'keeping a food journal and storing meal history',
            'storing measurements, progress photos, and a profile photo',
            'running the calendar and training bookings',
            'communication with the coach and handling contact-form messages',
            'notifying the person who runs the service about new messages and bookings',
            'keeping the service secure and working properly',
          ],
        },
      ],
    },
    {
      title: '5. Legal bases',
      blocks: [
        {
          type: 'p',
          text: 'We do not treat consent as the basis for everything. Given how the service works today, we distinguish:',
        },
        {
          type: 'ul',
          items: [
            'providing the service at your request — the account, sign-in, journal, measurements, calendar, chat, and contact are processed because you use those features',
            'a legitimate interest in service security, limiting abuse, and the administrative handling of bookings and messages',
            'consent — a separate, explicit consent to process health data when you save exercise restrictions',
          ],
        },
        {
          type: 'p',
          text: 'We do not rely on a legal obligation for tax settlements, or on marketing, because the service does not run online payments or advertising campaigns based on your data.',
        },
      ],
    },
    {
      title: '6. Recipients and external services',
      blocks: [
        {
          type: 'p',
          text: 'Data may be shared with parties that help YullFit operate, in particular providers of hosting, database infrastructure, and technical services.',
        },
        {
          type: 'p',
          text: 'YullFit currently uses, among others, Vercel and Neon. For administrative notifications and communication related to messages or bookings, a limited set of data may also be processed via Telegram.',
        },
        {
          type: 'p',
          text: 'When you use the product search, the search query may be sent to Open Food Facts without data that identifies your account.',
        },
        {
          type: 'p',
          text: 'The person who operates YullFit can access data in the admin panel only as needed to support users, bookings, messages, and the security of the service.',
        },
        {
          type: 'p',
          text: 'Data are not sent to external payment systems, newsletters, or analytics tools if those services are not actively used in YullFit.',
        },
      ],
    },
    {
      title: '7. Transfers outside the European Economic Area',
      blocks: [
        {
          type: 'p',
          text: 'Some of the services above may process data outside the European Economic Area. This may apply in particular to hosting, the database, and Telegram. The exact location depends on each provider’s infrastructure.',
        },
        {
          type: 'p',
          text: 'We therefore do not claim that all data stay inside the EEA, and we do not describe transfer safeguards that we have not verified with the providers.',
        },
      ],
    },
    {
      title: '8. Retention',
      blocks: [
        {
          type: 'p',
          text: 'Account data and panel-related data are stored for as long as you use the account. They may be kept longer only if the law requires it, or if it is necessary to protect claims or the security of the service.',
        },
        {
          type: 'p',
          text: 'You can ask for your account or data to be deleted using the contact details provided in the service. YullFit does not currently offer a way to delete all data yourself from the account. Some information — for example notifications already sent, or records needed for security — may remain with service providers for their own retention periods.',
        },
      ],
    },
    {
      title: '9. Your rights',
      blocks: [
        {
          type: 'p',
          text: 'Under the GDPR you may request access to your data, rectification, erasure, restriction of processing, and — where the law provides for it — object to processing and receive your data in a portable form. If processing is based on consent, you will be able to withdraw it. Withdrawal does not affect the lawfulness of processing before the withdrawal.',
        },
        {
          type: 'p',
          text: 'We handle requests through the contact details provided in the service. We do not promise immediate, fully automatic deletion of all data, because that feature is not yet available in the account. You may also lodge a complaint with the competent data-protection authority — in Poland, the President of the Personal Data Protection Office.',
        },
      ],
    },
    {
      title: '10. Cookies',
      blocks: [
        {
          type: 'p',
          text: 'YullFit uses cookies needed to keep you signed in and to remember the language you chose. We do not use analytics or marketing cookies, and this document is not a separate cookie policy.',
        },
      ],
    },
    {
      title: '11. Security',
      blocks: [
        {
          type: 'p',
          text: 'We apply security measures appropriate to the nature of the service. Access to data is limited to the people and systems that need it to run YullFit. Passwords are not stored in a readable form. We do not, however, guarantee absolute security of data on the internet.',
        },
      ],
    },
    {
      title: '12. Children',
      blocks: [
        {
          type: 'p',
          text: 'YullFit is intended for people who use an account and the training and nutrition features on their own. The service does not currently verify a user’s age. If you believe a child’s data were provided without appropriate permission, please contact us using the details given in the service.',
        },
      ],
    },
    {
      title: '13. Changes to this policy',
      blocks: [
        {
          type: 'p',
          text: 'This policy may be updated when the way the service works or the scope of processed data changes. The current version is published on this page. The date of the latest update is shown at the top of the document.',
        },
      ],
    },
    {
      title: '14. Contact',
      blocks: [
        {
          type: 'p',
          text: 'For matters related to privacy and the processing of data, you can get in touch using the contact details provided in the service.',
        },
      ],
    },
  ],
};

const ru: TermsCopy = {
  title: 'Политика конфиденциальности YullFit',
  intro:
    'YullFit — это интернет-платформа, которая помогает организовывать тренировки, питание и другие функции панели. Эта политика объясняет, какие персональные данные могут обрабатываться при использовании сервиса — исходя из того, как YullFit работает сейчас.',
  updated: 'Последнее обновление: 7 сентября 2026',
  backHome: 'Вернуться на главную',
  linkLabel: 'Политика конфиденциальности',
  sections: [
    {
      title: '1. Общие сведения',
      blocks: [
        {
          type: 'p',
          text: 'Политика касается обработки персональных данных в связи с использованием YullFit: публичного сайта, аккаунта, панели пользователя и обращения в сервис.',
        },
        {
          type: 'p',
          text: 'Контролёром данных по GDPR является лицо, которое ведёт сервис YullFit. Полные идентификационные данные контролёра будут добавлены на эту страницу, когда они будут официально определены. Мы не указываем здесь вымышленную компанию, адрес или регистрационные номера.',
        },
      ],
    },
    {
      title: '2. Какие данные могут обрабатываться',
      blocks: [
        {
          type: 'p',
          text: 'Мы обрабатываем только те данные, которые следуют из работы сервиса. В зависимости от используемых функций это могут быть:',
        },
        {
          type: 'ul',
          items: [
            'данные аккаунта: адрес электронной почты, имя, фамилия, номер телефона и пароль в виде, который нельзя прочитать',
            'данные, необходимые для сохранения входа, включая cookie сессии',
            'выбранный язык интерфейса, который сохраняется в том числе в cookie',
            'данные дневника питания: продукты, приёмы пищи, количество, калории, пищевая ценность, а также история и сводки',
            'измерения тела, например вес и обхваты, фото прогресса и фото профиля, если вы их добавляете',
            'цели и ограничения по упражнениям, если вы их указываете',
            'данные записи на тренировки: дата и время, статус записи и связь с аккаунтом',
            'текст сообщений в чате с тренером',
            'данные из формы контакта или заявки: имя, email или телефон и текст сообщения',
            'результаты квизов и прогресс в учебных материалах, если вы ими пользуетесь',
            'сведения, необходимые для работы и безопасности сервиса, например записи, связанные со входом и регистрацией',
          ],
        },
        {
          type: 'p',
          text: 'Сервис не собирает платёжные данные. Мы также не ведём собственный маркетинговый трекинг и не используем внешние аналитические инструменты.',
        },
      ],
    },
    {
      title: '3. Данные, которые могут относиться к здоровью',
      blocks: [
        {
          type: 'p',
          text: 'Некоторые поля в YullFit необязательны, но могут содержать сведения о здоровье. Это особенно касается ограничений по упражнениям, куда можно внести травмы, боль, противопоказания, беременность, операции или рекомендации врача. Похожие сведения могут появиться и в чате, в контактном сообщении или на фото прогресса.',
        },
        {
          type: 'p',
          text: 'Если вы указываете такую информацию, она может относиться к особой категории данных о здоровье. Она требует особой защиты. Дневник питания и измерения тела — это персональные данные, связанные с образом жизни и формой; сами по себе они не являются медицинской документацией, но мы относимся к ним осторожно.',
        },
        {
          type: 'p',
          text: 'Если вы хотите сохранить ограничения по упражнениям, YullFit просит отдельное явное согласие на обработку предоставленных вами данных о здоровье. Согласие добровольно, и его можно отозвать в том же месте. Отзыв согласия автоматически не удаляет ранее сохранённые сведения о здоровье.',
        },
      ],
    },
    {
      title: '4. Цели обработки',
      blocks: [
        {
          type: 'p',
          text: 'Данные обрабатываются для того, чтобы сервис мог делать то, о чём вы просите:',
        },
        {
          type: 'ul',
          items: [
            'создание и ведение аккаунта, а также вход в систему',
            'предоставление функций панели YullFit',
            'ведение дневника питания и хранение истории приёмов пищи',
            'хранение измерений, фото прогресса и фото профиля',
            'работа календаря и записи на тренировки',
            'общение с тренером и обработка обращений из формы контакта',
            'уведомление лица, ведущего сервис, о новых сообщениях и записях',
            'поддержание безопасности и стабильной работы сервиса',
          ],
        },
      ],
    },
    {
      title: '5. Правовые основания',
      blocks: [
        {
          type: 'p',
          text: 'Мы не относим всю обработку к согласию. С учётом того, как сервис работает сегодня, различаем:',
        },
        {
          type: 'ul',
          items: [
            'оказание услуги по вашей просьбе — аккаунт, вход, дневник, измерения, календарь, чат и контакт обрабатываются потому, что вы сами пользуетесь этими функциями',
            'законный интерес в безопасности сервиса, ограничении злоупотреблений и административной обработке записей и сообщений',
            'согласие — отдельное явное согласие на обработку данных о здоровье, когда вы сохраняете ограничения по упражнениям',
          ],
        },
        {
          type: 'p',
          text: 'Мы не ссылаемся на правовую обязанность в части налоговых расчётов и не обрабатываем данные для маркетинга, потому что сервис не принимает онлайн-платежи и не ведёт рекламные кампании на основе ваших данных.',
        },
      ],
    },
    {
      title: '6. Получатели данных и внешние сервисы',
      blocks: [
        {
          type: 'p',
          text: 'Данные могут передаваться лицам, которые поддерживают работу YullFit, в частности поставщикам хостинга, инфраструктуры баз данных и технических услуг.',
        },
        {
          type: 'p',
          text: 'Сейчас YullFit использует, среди прочего, услуги Vercel и Neon. Для административных уведомлений и коммуникации, связанной с сообщениями или записями на тренировки, ограниченный объём данных может обрабатываться также через Telegram.',
        },
        {
          type: 'p',
          text: 'При использовании поиска продуктов запросы могут передаваться в Open Food Facts без данных, идентифицирующих аккаунт пользователя.',
        },
        {
          type: 'p',
          text: 'Доступ к данным в панели администратора имеет лицо, ведущее YullFit, только в объёме, необходимом для работы с пользователями, записями, сообщениями и обеспечением безопасности сервиса.',
        },
        {
          type: 'p',
          text: 'Данные не передаются во внешние платёжные системы, рассылки или аналитические инструменты, если такие услуги не используются в YullFit.',
        },
      ],
    },
    {
      title: '7. Передача данных за пределы Европейской экономической зоны',
      blocks: [
        {
          type: 'p',
          text: 'Некоторые из перечисленных сервисов могут обрабатывать данные за пределами Европейской экономической зоны. Это может касаться хостинга, базы данных и Telegram. Точное место обработки зависит от инфраструктуры поставщика.',
        },
        {
          type: 'p',
          text: 'Поэтому мы не утверждаем, что все данные остаются только в ЕЭЗ, и не описываем меры защиты передачи, которые не проверили у поставщиков.',
        },
      ],
    },
    {
      title: '8. Срок хранения',
      blocks: [
        {
          type: 'p',
          text: 'Данные аккаунта и данные, связанные с функциями панели, хранятся в течение периода пользования аккаунтом. Дольше они могут храниться только если этого требует закон либо если это необходимо для защиты требований или безопасности сервиса.',
        },
        {
          type: 'p',
          text: 'Вы можете попросить удалить аккаунт или данные через контактные данные, указанные в сервисе. Сейчас в YullFit нет самостоятельного удаления всех данных из аккаунта. Часть сведений — например уже отправленные уведомления или записи, нужные для безопасности — может оставаться у поставщиков услуг в течение их собственных сроков хранения.',
        },
      ],
    },
    {
      title: '9. Ваши права',
      blocks: [
        {
          type: 'p',
          text: 'По GDPR вы можете запросить доступ к своим данным, их исправление, удаление, ограничение обработки, а также — в случаях, предусмотренных законом — возразить против обработки и получить данные в переносимом виде. Если основанием станет согласие, его можно будет отозвать. Отзыв не влияет на законность обработки до отзыва.',
        },
        {
          type: 'p',
          text: 'Запросы выполняются через контактные данные, указанные в сервисе. Мы не обещаем мгновенное полностью автоматическое удаление всех данных, потому что такой функции пока нет в аккаунте. Вы также можете подать жалобу в компетентный орган по защите данных — в Польше это Президент Управления по защите персональных данных.',
        },
      ],
    },
    {
      title: '10. Файлы cookie',
      blocks: [
        {
          type: 'p',
          text: 'YullFit использует cookie, необходимые для входа и для запоминания выбранного языка. Мы не используем аналитические или маркетинговые cookie, и этот документ не является отдельной политикой cookie.',
        },
      ],
    },
    {
      title: '11. Безопасность',
      blocks: [
        {
          type: 'p',
          text: 'Мы применяем меры безопасности, соответствующие характеру сервиса. Доступ к данным ограничен людьми и системами, которым он нужен для работы YullFit. Пароли не хранятся в открытом виде. При этом мы не гарантируем абсолютную безопасность данных в интернете.',
        },
      ],
    },
    {
      title: '12. Несовершеннолетние',
      blocks: [
        {
          type: 'p',
          text: 'YullFit предназначен для людей, которые самостоятельно пользуются аккаунтом и функциями тренировок и питания. Сейчас сервис не проверяет возраст пользователя. Если вы считаете, что данные несовершеннолетнего были указаны без соответствующего разрешения, свяжитесь с нами через данные, указанные в сервисе.',
        },
      ],
    },
    {
      title: '13. Изменение политики',
      blocks: [
        {
          type: 'p',
          text: 'Политика может обновляться, если изменится работа сервиса или состав обрабатываемых данных. Актуальная версия публикуется на этой странице. Дата последнего обновления указана в начале документа.',
        },
      ],
    },
    {
      title: '14. Контакт',
      blocks: [
        {
          type: 'p',
          text: 'По вопросам конфиденциальности и обработки данных можно обратиться через контактные данные, указанные в сервисе.',
        },
      ],
    },
  ],
};

const copies: Record<LandingLang, TermsCopy> = { pl, en, ru };

export function getPrivacyCopy(lang: LandingLang): TermsCopy {
  return copies[lang];
}
