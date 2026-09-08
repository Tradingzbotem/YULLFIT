import type { LandingLang } from './landing-locale';

export type TermsBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

export type TermsSection = {
  title: string;
  blocks: TermsBlock[];
};

export type TermsCopy = {
  title: string;
  intro: string;
  updated: string;
  backHome: string;
  linkLabel: string;
  sections: TermsSection[];
};

const pl: TermsCopy = {
  title: 'Regulamin korzystania z YullFit',
  intro:
    'Ten dokument opisuje, na jakich zasadach można korzystać z platformy YullFit. Jest napisany tak, żeby był zrozumiały — bez zbędnego formalizmu.',
  updated: 'Ostatnia aktualizacja: 7 września 2026',
  backHome: 'Wróć na stronę główną',
  linkLabel: 'Regulamin',
  sections: [
    {
      title: '1. Postanowienia ogólne',
      blocks: [
        {
          type: 'p',
          text: 'YullFit jest platformą internetową, która wspiera użytkowników w organizacji treningów, odżywiania oraz korzystaniu z pozostałych dostępnych funkcji.',
        },
        {
          type: 'p',
          text: 'Niniejszy regulamin określa zasady korzystania z serwisu. Korzystanie z YullFit oznacza, że użytkownik zapoznał się z regulaminem i zobowiązuje się go przestrzegać.',
        },
      ],
    },
    {
      title: '2. Konto użytkownika',
      blocks: [
        {
          type: 'p',
          text: 'Część funkcji YullFit wymaga utworzenia indywidualnego konta. Przy rejestracji i późniejszym korzystaniu z serwisu użytkownik powinien podawać dane prawdziwe i aktualne.',
        },
        {
          type: 'ul',
          items: [
            'Użytkownik odpowiada za zachowanie poufności danych logowania oraz za bezpieczeństwo swojego konta.',
            'Kontem nie należy dzielić się z osobami trzecimi.',
            'W razie naruszenia regulaminu konto może zostać ograniczone, zablokowane lub usunięte.',
            'Użytkownik może poprosić o usunięcie konta, korzystając z danych kontaktowych wskazanych w serwisie.',
          ],
        },
      ],
    },
    {
      title: '3. Funkcje YullFit',
      blocks: [
        {
          type: 'p',
          text: 'Zakres dostępnych funkcji może zależeć od konta i aktualnego etapu rozwoju platformy. Część funkcji, takich jak czat lub rezerwacja treningów, może być dostępna dopiero po ich udostępnieniu przez osobę prowadzącą serwis. Obecnie YullFit może obejmować w szczególności:',
        },
        {
          type: 'ul',
          items: [
            'kalendarz i rezerwację dostępnych terminów treningowych',
            'dziennik żywieniowy, w tym kontrolę kalorii oraz wartości odżywczych',
            'historię i podsumowania posiłków',
            'pomiary ciała oraz zdjęcia postępu',
            'cele i zastrzeżenia do ćwiczeń',
            'czat i komunikację z trenerem',
            'zdjęcie profilowe i ustawienia konta',
            'inne funkcje dostępne w panelu użytkownika',
          ],
        },
        {
          type: 'p',
          text: 'YullFit może rozwijać, zmieniać, ograniczać lub wyłączać poszczególne funkcje wraz z rozwojem platformy.',
        },
      ],
    },
    {
      title: '4. Dziennik żywieniowy',
      blocks: [
        {
          type: 'p',
          text: 'Dane i wyliczenia w dzienniku żywieniowym mają charakter informacyjny i pomocniczy. Służą organizacji posiłków oraz orientacyjnej kontroli kalorii i wartości odżywczych.',
        },
        {
          type: 'ul',
          items: [
            'Wartości kalorii i wartości odżywczych mogą zależeć od danych produktów oraz od sposobu ich wprowadzenia.',
            'YullFit nie gwarantuje absolutnej dokładności każdej wyświetlanej wartości.',
            'Użytkownik odpowiada za poprawność danych, które wprowadza do dziennika.',
          ],
        },
      ],
    },
    {
      title: '5. Informacje treningowe i żywieniowe',
      blocks: [
        {
          type: 'p',
          text: 'Treści dostępne w YullFit, w tym informacje o treningu, odżywianiu, kaloriach i postępach, mają charakter edukacyjny i organizacyjny. Nie stanowią diagnozy medycznej i nie zastępują konsultacji z lekarzem, dietetykiem, fizjoterapeutą ani innym właściwym specjalistą.',
        },
        {
          type: 'p',
          text: 'Użytkownik powinien uwzględniać swój stan zdrowia, samopoczucie oraz ewentualne przeciwwskazania. W razie bólu, urazu lub niepokojących objawów warto przerwać aktywność i skonsultować się ze specjalistą. Decyzje dotyczące treningu i odżywiania użytkownik podejmuje samodzielnie.',
        },
      ],
    },
    {
      title: '6. Rezerwacja treningów',
      blocks: [
        {
          type: 'p',
          text: 'YullFit umożliwia rezerwację terminów treningowych udostępnionych w kalendarzu. Dostępność tych terminów może się zmieniać.',
        },
        {
          type: 'ul',
          items: [
            'Rezerwację można odwołać najpóźniej 12 godzin przed planowanym treningiem. Późniejsze odwołanie może być niedostępne w serwisie.',
            'Szczegółowe zasady organizacyjne, w tym godziny, miejsce oraz skutki spóźnionego odwołania lub nieobecności, mogą być przekazywane użytkownikowi osobno.',
          ],
        },
      ],
    },
    {
      title: '7. Treści dodawane przez użytkownika',
      blocks: [
        {
          type: 'p',
          text: 'Użytkownik może dodawać w serwisie własne treści, w szczególności wiadomości oraz zdjęcia sylwetki lub zdjęcie profilowe. Odpowiada za to, co przesyła, i nie powinien publikować materiałów niezgodnych z prawem, obraźliwych albo naruszających prawa innych osób.',
        },
        {
          type: 'p',
          text: 'Treści te są widoczne dla osoby prowadzącej serwis w zakresie potrzebnym do świadczenia usług. YullFit nie wykorzystuje ich do celów reklamowych.',
        },
      ],
    },
    {
      title: '8. Płatności',
      blocks: [
        {
          type: 'p',
          text: 'YullFit nie prowadzi obecnie płatności online w serwisie i nie przetwarza danych płatniczych. Jeśli usługa jest odpłatna, zasady płatności, odwołań i rozliczeń mogą być ustalane i przekazywane poza serwisem.',
        },
      ],
    },
    {
      title: '9. Zasady korzystania z serwisu',
      blocks: [
        {
          type: 'p',
          text: 'Użytkownik zobowiązuje się korzystać z YullFit w sposób zgodny z przeznaczeniem platformy i z obowiązującym prawem. Niedozwolone jest w szczególności:',
        },
        {
          type: 'ul',
          items: [
            'podejmowanie działań niezgodnych z prawem',
            'próby uzyskania dostępu do cudzych kont',
            'ingerowanie w działanie serwisu lub jego zabezpieczeń',
            'masowe lub automatyczne działania utrudniające pracę serwisu',
            'przesyłanie szkodliwych, obraźliwych lub wprowadzających w błąd treści',
            'wykorzystywanie platformy w sposób naruszający prawa innych osób',
          ],
        },
      ],
    },
    {
      title: '10. Dostępność serwisu',
      blocks: [
        {
          type: 'p',
          text: 'Dokładamy starań, aby YullFit działał sprawnie, jednak serwis może być czasowo niedostępny z powodów technicznych, konserwacyjnych lub niezależnych od operatora platformy.',
        },
        {
          type: 'p',
          text: 'Mogą być prowadzone prace serwisowe, a funkcje mogą być modyfikowane. YullFit nie gwarantuje nieprzerwanej, całkowitej dostępności systemu.',
        },
      ],
    },
    {
      title: '11. Odpowiedzialność',
      blocks: [
        {
          type: 'p',
          text: 'Użytkownik korzysta z funkcji YullFit zgodnie z ich przeznaczeniem i na własną odpowiedzialność w zakresie danych, które wprowadza, oraz decyzji, które podejmuje na ich podstawie — w tym decyzji dotyczących treningu i odżywiania.',
        },
        {
          type: 'p',
          text: 'YullFit nie odpowiada za skutki wynikające z podania nieprawdziwych, nieaktualnych lub niepełnych danych. Ograniczenia odpowiedzialności nie wyłączają ani nie ograniczają uprawnień przysługujących użytkownikowi na podstawie bezwzględnie obowiązujących przepisów prawa.',
        },
      ],
    },
    {
      title: '12. Własność intelektualna',
      blocks: [
        {
          type: 'p',
          text: 'Nazwa YullFit, treści publikowane w serwisie, układ strony, grafiki, materiały oraz pozostałe elementy platformy stanowią przedmiot ochrony. Nie mogą być kopiowane, rozpowszechniane ani wykorzystywane bez zgody, chyba że bezwzględnie obowiązujące przepisy prawa stanowią inaczej.',
        },
      ],
    },
    {
      title: '13. Zmiany regulaminu',
      blocks: [
        {
          type: 'p',
          text: 'Regulamin może być aktualizowany wraz z rozwojem platformy i zmianą dostępnych funkcji. Aktualna wersja jest publikowana na tej stronie. Data ostatniej aktualizacji jest podana na początku dokumentu.',
        },
      ],
    },
    {
      title: '14. Kontakt',
      blocks: [
        {
          type: 'p',
          text: 'W sprawach dotyczących działania YullFit można skontaktować się za pomocą danych kontaktowych wskazanych w serwisie.',
        },
      ],
    },
  ],
};

const en: TermsCopy = {
  title: 'YullFit Terms of Use',
  intro:
    'This document explains the basic rules for using the YullFit platform. It is written to be clear and practical, without unnecessary legal language.',
  updated: 'Last updated: 7 September 2026',
  backHome: 'Back to the homepage',
  linkLabel: 'Terms of Use',
  sections: [
    {
      title: '1. General provisions',
      blocks: [
        {
          type: 'p',
          text: 'YullFit is an online platform that helps users organise training, nutrition, and the other features available in the service.',
        },
        {
          type: 'p',
          text: 'These terms set out the rules for using the service. By using YullFit, you confirm that you have read these terms and agree to follow them.',
        },
      ],
    },
    {
      title: '2. User account',
      blocks: [
        {
          type: 'p',
          text: 'Some YullFit features require an individual account. When registering and using the service, you should provide accurate and up-to-date information.',
        },
        {
          type: 'ul',
          items: [
            'You are responsible for keeping your login details confidential and for the security of your account.',
            'You should not share your account with other people.',
            'If these terms are breached, an account may be restricted, blocked, or deleted.',
            'You may request account deletion using the contact details provided in the service.',
          ],
        },
      ],
    },
    {
      title: '3. YullFit features',
      blocks: [
        {
          type: 'p',
          text: 'The features available to you may depend on your account and on the current stage of the platform. Some features, such as chat or training bookings, may become available only after they are enabled by the person who runs the service. YullFit may include, in particular:',
        },
        {
          type: 'ul',
          items: [
            'a calendar and booking of available training slots',
            'a food journal, including calorie and nutritional tracking',
            'meal history and summaries',
            'body measurements and progress photos',
            'goals and exercise restrictions',
            'chat and communication with the coach',
            'a profile photo and account settings',
            'other features available in the user panel',
          ],
        },
        {
          type: 'p',
          text: 'YullFit may develop, change, limit, or discontinue individual features as the platform evolves.',
        },
      ],
    },
    {
      title: '4. Food journal',
      blocks: [
        {
          type: 'p',
          text: 'The data and calculations in the food journal are informational and supportive. They are intended to help you organise meals and get an approximate view of calories and nutritional values.',
        },
        {
          type: 'ul',
          items: [
            'Calorie and nutritional values may depend on product data and on how they are entered.',
            'YullFit does not guarantee absolute accuracy of every displayed value.',
            'You are responsible for the accuracy of the data you enter into the journal.',
          ],
        },
      ],
    },
    {
      title: '5. Training and nutrition information',
      blocks: [
        {
          type: 'p',
          text: 'The content available in YullFit, including information about training, nutrition, calories, and progress, is educational and organisational. It is not a medical diagnosis and does not replace a consultation with a doctor, dietitian, physiotherapist, or another qualified specialist.',
        },
        {
          type: 'p',
          text: 'You should take into account your health, how you feel, and any contraindications. If you experience pain, an injury, or worrying symptoms, it is better to stop the activity and consult a specialist. Decisions about training and nutrition are yours to make.',
        },
      ],
    },
    {
      title: '6. Training bookings',
      blocks: [
        {
          type: 'p',
          text: 'YullFit allows you to book training slots made available in the calendar. The availability of those slots may change.',
        },
        {
          type: 'ul',
          items: [
            'A booking can be cancelled no later than 12 hours before the planned session. A later cancellation may not be available in the service.',
            'More detailed organisational rules, including times, location, and the consequences of a late cancellation or a no-show, may be shared with you separately.',
          ],
        },
      ],
    },
    {
      title: '7. Content you add',
      blocks: [
        {
          type: 'p',
          text: 'You may add your own content in the service, in particular messages and progress or profile photos. You are responsible for what you send and should not upload material that is unlawful, offensive, or that infringes other people’s rights.',
        },
        {
          type: 'p',
          text: 'This content is visible to the person who runs the service as needed to provide the service. YullFit does not use it for advertising.',
        },
      ],
    },
    {
      title: '8. Payments',
      blocks: [
        {
          type: 'p',
          text: 'YullFit does not currently process online payments in the service and does not collect payment data. If a service is paid, the payment, cancellation, and settlement rules may be agreed and shared outside the service.',
        },
      ],
    },
    {
      title: '9. Acceptable use',
      blocks: [
        {
          type: 'p',
          text: 'You agree to use YullFit as intended and in accordance with applicable law. In particular, the following is not allowed:',
        },
        {
          type: 'ul',
          items: [
            'unlawful activity',
            'attempts to access someone else’s account',
            'interfering with the service or its security',
            'mass or automated activity that disrupts the service',
            'sending harmful, offensive, or misleading content',
            'using the platform in a way that infringes other people’s rights',
          ],
        },
      ],
    },
    {
      title: '10. Service availability',
      blocks: [
        {
          type: 'p',
          text: 'We aim to keep YullFit running smoothly. The service may nevertheless be temporarily unavailable for technical, maintenance, or other reasons outside the operator’s control.',
        },
        {
          type: 'p',
          text: 'Maintenance work may take place, and features may be modified. YullFit does not guarantee uninterrupted or complete system availability.',
        },
      ],
    },
    {
      title: '11. Responsibility',
      blocks: [
        {
          type: 'p',
          text: 'You use YullFit features for their intended purpose and are responsible for the data you enter and for the decisions you make on that basis — including decisions about training and nutrition.',
        },
        {
          type: 'p',
          text: 'YullFit is not responsible for consequences arising from false, outdated, or incomplete data. These limitations do not exclude or restrict any rights you have under mandatory applicable law.',
        },
      ],
    },
    {
      title: '12. Intellectual property',
      blocks: [
        {
          type: 'p',
          text: 'The YullFit name, the content published in the service, the page layout, graphics, materials, and other elements of the platform are protected. They may not be copied, distributed, or used without permission, unless mandatory applicable law provides otherwise.',
        },
      ],
    },
    {
      title: '13. Changes to these terms',
      blocks: [
        {
          type: 'p',
          text: 'These terms may be updated as the platform develops and as features change. The current version is published on this page. The date of the latest update is shown at the top of the document.',
        },
      ],
    },
    {
      title: '14. Contact',
      blocks: [
        {
          type: 'p',
          text: 'For matters related to how YullFit works, you can get in touch using the contact details provided in the service.',
        },
      ],
    },
  ],
};

const ru: TermsCopy = {
  title: 'Правила пользования YullFit',
  intro:
    'Этот документ описывает, на каких условиях можно пользоваться платформой YullFit. Текст написан просто и понятно, без лишней юридической сложности.',
  updated: 'Последнее обновление: 7 сентября 2026',
  backHome: 'Вернуться на главную',
  linkLabel: 'Правила',
  sections: [
    {
      title: '1. Общие положения',
      blocks: [
        {
          type: 'p',
          text: 'YullFit — это интернет-платформа, которая помогает пользователям организовывать тренировки, питание и пользоваться другими доступными функциями.',
        },
        {
          type: 'p',
          text: 'Настоящие правила определяют порядок пользования сервисом. Пользуясь YullFit, пользователь подтверждает, что ознакомился с правилами и обязуется их соблюдать.',
        },
      ],
    },
    {
      title: '2. Аккаунт пользователя',
      blocks: [
        {
          type: 'p',
          text: 'Часть функций YullFit требует создания индивидуального аккаунта. При регистрации и дальнейшем использовании сервиса следует указывать достоверные и актуальные данные.',
        },
        {
          type: 'ul',
          items: [
            'Пользователь отвечает за конфиденциальность данных для входа и за безопасность своего аккаунта.',
            'Аккаунтом не следует делиться с третьими лицами.',
            'При нарушении правил аккаунт может быть ограничен, заблокирован или удалён.',
            'Пользователь может запросить удаление аккаунта через контактные данные, указанные в сервисе.',
          ],
        },
      ],
    },
    {
      title: '3. Функции YullFit',
      blocks: [
        {
          type: 'p',
          text: 'Набор доступных функций может зависеть от аккаунта и текущего этапа развития платформы. Часть функций, например чат или запись на тренировки, может стать доступной только после того, как их откроет лицо, ведущее сервис. Сейчас YullFit может включать, в частности:',
        },
        {
          type: 'ul',
          items: [
            'календарь и запись на доступные тренировочные слоты',
            'дневник питания, включая контроль калорий и пищевой ценности',
            'историю и сводки по приёмам пищи',
            'измерения тела и фото прогресса',
            'цели и ограничения по упражнениям',
            'чат и общение с тренером',
            'фото профиля и настройки аккаунта',
            'другие функции, доступные в панели пользователя',
          ],
        },
        {
          type: 'p',
          text: 'YullFit может развивать, изменять, ограничивать или отключать отдельные функции по мере развития платформы.',
        },
      ],
    },
    {
      title: '4. Дневник питания',
      blocks: [
        {
          type: 'p',
          text: 'Данные и расчёты в дневнике питания носят информационный и вспомогательный характер. Они помогают организовать питание и ориентировочно контролировать калории и пищевую ценность.',
        },
        {
          type: 'ul',
          items: [
            'Значения калорий и пищевой ценности могут зависеть от данных о продуктах и от способа их ввода.',
            'YullFit не гарантирует абсолютную точность каждого отображаемого значения.',
            'Пользователь отвечает за корректность данных, которые вносит в дневник.',
          ],
        },
      ],
    },
    {
      title: '5. Информация о тренировках и питании',
      blocks: [
        {
          type: 'p',
          text: 'Материалы в YullFit, включая информацию о тренировках, питании, калориях и прогрессе, носят образовательный и организационный характер. Они не являются медицинским диагнозом и не заменяют консультацию врача, диетолога, физиотерапевта или другого профильного специалиста.',
        },
        {
          type: 'p',
          text: 'Пользователю следует учитывать своё состояние здоровья, самочувствие и возможные противопоказания. При боли, травме или тревожных симптомах лучше прекратить активность и обратиться к специалисту. Решения о тренировках и питании пользователь принимает самостоятельно.',
        },
      ],
    },
    {
      title: '6. Запись на тренировки',
      blocks: [
        {
          type: 'p',
          text: 'YullFit позволяет бронировать тренировочные слоты, доступные в календаре. Наличие этих слотов может меняться.',
        },
        {
          type: 'ul',
          items: [
            'Запись можно отменить не позднее чем за 12 часов до запланированной тренировки. Более поздняя отмена может быть недоступна в сервисе.',
            'Подробные организационные правила, включая время, место и последствия поздней отмены или неявки, могут быть сообщены пользователю отдельно.',
          ],
        },
      ],
    },
    {
      title: '7. Контент, который добавляет пользователь',
      blocks: [
        {
          type: 'p',
          text: 'Пользователь может добавлять в сервисе собственный контент, в частности сообщения и фото прогресса или фото профиля. Он отвечает за то, что отправляет, и не должен публиковать материалы, которые противоречат закону, оскорбительны или нарушают права других лиц.',
        },
        {
          type: 'p',
          text: 'Этот контент виден лицу, ведущему сервис, в объёме, нужном для оказания услуг. YullFit не использует его в рекламных целях.',
        },
      ],
    },
    {
      title: '8. Платежи',
      blocks: [
        {
          type: 'p',
          text: 'Сейчас YullFit не проводит онлайн-платежи в сервисе и не обрабатывает платёжные данные. Если услуга платная, правила оплаты, отмены и расчётов могут согласовываться и сообщаться вне сервиса.',
        },
      ],
    },
    {
      title: '9. Правила пользования сервисом',
      blocks: [
        {
          type: 'p',
          text: 'Пользователь обязуется использовать YullFit по назначению и в соответствии с действующим законодательством. В частности, запрещено:',
        },
        {
          type: 'ul',
          items: [
            'совершать действия, противоречащие закону',
            'пытаться получить доступ к чужим аккаунтам',
            'вмешиваться в работу сервиса или его защиту',
            'массовые или автоматические действия, которые мешают работе сервиса',
            'отправлять вредный, оскорбительный или вводящий в заблуждение контент',
            'использовать платформу способом, нарушающим права других лиц',
          ],
        },
      ],
    },
    {
      title: '10. Доступность сервиса',
      blocks: [
        {
          type: 'p',
          text: 'Мы стремимся к стабильной работе YullFit, однако сервис может быть временно недоступен по техническим причинам, из-за обслуживания или по обстоятельствам, не зависящим от оператора платформы.',
        },
        {
          type: 'p',
          text: 'Могут проводиться технические работы, а функции могут изменяться. YullFit не гарантирует непрерывную или полную доступность системы.',
        },
      ],
    },
    {
      title: '11. Ответственность',
      blocks: [
        {
          type: 'p',
          text: 'Пользователь использует функции YullFit по их назначению и несёт ответственность за вводимые данные, а также за решения, которые принимает на их основе, включая решения о тренировках и питании.',
        },
        {
          type: 'p',
          text: 'YullFit не отвечает за последствия, связанные с недостоверными, устаревшими или неполными данными. Ограничения ответственности не затрагивают права, которые принадлежат пользователю в силу императивных норм закона.',
        },
      ],
    },
    {
      title: '12. Интеллектуальная собственность',
      blocks: [
        {
          type: 'p',
          text: 'Название YullFit, материалы сервиса, структура страниц, графика и другие элементы платформы охраняются. Их нельзя копировать, распространять или использовать без согласия, если иное не предусмотрено императивными нормами закона.',
        },
      ],
    },
    {
      title: '13. Изменение правил',
      blocks: [
        {
          type: 'p',
          text: 'Правила могут обновляться по мере развития платформы и изменения функций. Актуальная версия публикуется на этой странице. Дата последнего обновления указана в начале документа.',
        },
      ],
    },
    {
      title: '14. Контакт',
      blocks: [
        {
          type: 'p',
          text: 'По вопросам работы YullFit можно обратиться через контактные данные, указанные в сервисе.',
        },
      ],
    },
  ],
};

const copies: Record<LandingLang, TermsCopy> = { pl, en, ru };

export function getTermsCopy(lang: LandingLang): TermsCopy {
  return copies[lang];
}
