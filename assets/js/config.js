/*
 * Niezależny Dom – konfiguracja landing page'a.
 * Wszystko, co trzeba zmienić przed publikacją, jest w tym pliku.
 * Pozycje oznaczone "TODO" wymagają potwierdzenia przez firmę (patrz README).
 */
window.ND_CONFIG = {
  // Jeden numer na całej stronie (research: dwa różne numery obniżały zaufanie).
  phone: '534 614 455',
  phoneHref: 'tel:+48534614455',

  company: {
    name: 'Niezależny Dom Sp. z o.o.',
    // TODO: potwierdzić adres salonu (w KRS figuruje ul. Unruga 42).
    address: 'ul. Jana Henryka Dąbrowskiego 529A, Poznań',
    nip: '', // TODO: uzupełnić – Google Ads wymaga jasnej informacji, kto prowadzi stronę.
    krs: ''  // TODO: uzupełnić
  },

  // Adres, na który quiz wysyła lead (POST, JSON). Pusty = tryb demo:
  // lead trafia do konsoli i do localStorage ("nd_leads_backup").
  // Przykłady: webhook Make/Zapier, endpoint CRM, własne API / funkcja serverless.
  leadEndpoint: '',
  // 'application/json' – standard. 'text/plain' – omija preflight CORS (np. Google Apps Script).
  leadContentType: 'application/json',

  // TODO: status partnerski Daikin – wpisać brzmienie, które firma ma na piśmie.
  // Brief: "Autoryzowany Serwis Daikin". Lokalizator Daikin: "Certyfikowany instalator oraz dystrybutor produktów Daikin".
  // Tekst trafia w każde miejsce strony oznaczone data-daikin-status i w {status} w wariantach nagłówka.
  daikinStatus: 'Autoryzowany Serwis Daikin',
  // Wpis firmy w lokalizatorze producenta – dowód statusu i adresu salonu.
  daikinLocatorUrl: 'https://www.daikin.pl/pl_pl/Znajdz-dystrybutora-Daikin/594010.html',

  // Krótki dowód zaufania przy pierwszym pytaniu quizu (sprawdzić liczby w dniu publikacji).
  trustLine: '4,9★ ze 142 opinii Google · własna ekipa od 2019 r.',

  quiz: {
    // Pytanie "Co jeszcze jest ważne?" (dotacja, raty, PV, cisza). Domyślnie wyłączone –
    // te tematy doradca porusza w rozmowie. Włączyć do testu A/B długiej ścieżki.
    askExtras: false
  },

  privacyUrl: 'https://niezaleznydom.pl/polityka-prywatnosci/', // TODO: sprawdzić adres
  googleReviewsUrl: '', // TODO: link do wizytówki Google z opiniami
  daikinUrl: 'https://www.daikin.pl/',

  // Kto oddzwania do leadów – brief: obsługa leadów to jedna osoba.
  advisorName: 'Witek', // TODO: potwierdzić
  // Realne oczekiwanie co do czasu kontaktu (jedyna negatywna opinia dotyczyła czekania na ofertę).
  // TODO: wpisać realny czas, np. "Oddzwonimy w ciągu 1 dnia roboczego."
  contactPromise: 'Oddzwonimy w godzinach pracy biura, żeby umówić dobór.',

  // Filtr zasięgu po początku kodu pocztowego (2 lub 3 cyfry, dopasowanie od lewej).
  // in     – w zasięgu montażu i serwisu (Wielkopolska + najbliższe okolice, do ok. 120 km w linii prostej)
  // border – strefa graniczna (ok. 120–150 km): przed telefonem komunikat "najpierw potwierdzimy dojazd",
  //          lead NIE jest liczony jako konwersja w reklamach, dopóki doradca nie potwierdzi dojazdu
  // reszta – ekran "poza zasięgiem", bez prośby o telefon
  // TODO: listy to przybliżenie – uzgodnić z ekipą montażową (najlepiej pełne kody lub lista miejscowości).
  serviceArea: {
    in: [
      '60', '61', '62', '63', '64',      // Wielkopolska
      '85', '860',                        // Bydgoszcz, Koronowo, Solec Kujawski
      '881', '883', '884',                // Inowrocław, Mogilno, Żnin
      '891', '893',                       // Nakło, Wyrzysk
      '774', '786',                       // Złotów, Wałcz
      '662', '663',                       // Świebodzin, Międzyrzecz
      '672', '674',                       // Głogów, Wschowa
      '562', '563'                        // Góra, Milicz
    ],
    border: [
      '65', '660', '661', '664', '665', '666', // Zielona Góra, Sulechów, Gorzów, Strzelce Kraj., Krosno Odrz.
      '671', '591', '593',                // Nowa Sól, Polkowice, Lubin
      '561', '564', '565', '551',         // Wołów, Oleśnica, Syców, Trzebnica
      '871', '877', '878', '882',         // Toruń, Aleksandrów Kuj., Włocławek, Radziejów
      '861', '894',                       // Świecie, Sępólno Kraj.
      '982', '984'                        // Sieradz, Wieruszów
    ]
  },

  // Warianty nagłówka (message match). Wybór: ?v=awaria|modernizacja|budowa|daikin
  // albo automatycznie po słowach w utm_term / utm_campaign / utm_content.
  variants: {
    default: {
      eyebrow: 'Pompy ciepła Daikin · Poznań i do 150 km',
      h1: 'Pompa ciepła policzona dla Twojego domu.',
      h1Accent: 'I ktoś, kto zostanie z Tobą po montażu.',
      lead: 'Moc dobieramy z obliczeń strat ciepła, a nie z metrażu. Montujemy własną ekipą, a po montażu serwisujemy jako {status}, z magazynem części w Poznaniu.'
    },
    awaria: {
      match: /awari|zepsu|pad[lł]|nie dzia|pilna|pilnie/i,
      eyebrow: 'Awaria pieca · Poznań i Wielkopolska',
      h1: 'Piec padł? Wymiana na pompę ciepła od 9 dni.',
      h1Accent: 'Dzwonisz i odbiera człowiek, nie call center.',
      lead: 'Przy awarii skracamy wszystko do minimum: krótki quiz albo od razu telefon. Własne ekipy, części Daikin na miejscu w Poznaniu.'
    },
    modernizacja: {
      match: /piec|wymian|modern|kocio[lł]|wegl|węgl|gaz/i,
      eyebrow: 'Wymiana pieca na pompę ciepła · Wielkopolska',
      h1: 'Wymiana pieca na pompę ciepła.',
      h1Accent: 'Także w starszym domu z grzejnikami.',
      lead: 'Najpierw liczymy straty ciepła i sprawdzamy Twoje grzejniki. Powiemy wprost, czy pompa się u Ciebie opłaci, i poprowadzimy dotację od A do Z.'
    },
    budowa: {
      match: /budow|nowy dom|nowego domu|projekt/i,
      eyebrow: 'Pompa ciepła do nowego domu · Poznań',
      h1: 'Pompa ciepła do nowego domu, dobrana z projektu, nie z katalogu.',
      h1Accent: 'Raz, a dobrze.',
      lead: 'Liczymy straty ciepła na podstawie projektu, koordynujemy montaż z etapami budowy i zostajemy z Tobą na lata jako {status}.'
    },
    daikin: {
      match: /daikin|altherma/i,
      eyebrow: 'Daikin Altherma · Poznań i Wielkopolska',
      h1: 'Pompy ciepła Daikin Altherma z montażem i serwisem.',
      h1Accent: '{status} z magazynem części w Poznaniu.',
      lead: 'Montujemy wyłącznie Daikin. Dobieramy model z obliczeń strat ciepła, montujemy własną ekipą i serwisujemy po montażu, bez szukania, kto za co odpowiada.'
    }
  }
};
