/*
 * Niezależny Dom – konfiguracja landing page'a.
 * Wszystko, co trzeba zmienić przed publikacją, jest w tym pliku.
 * Pozycje oznaczone "TODO" wymagają potwierdzenia przez firmę (patrz README).
 */
window.ND_CONFIG = {
  // Jeden numer na całej stronie (research: dwa różne numery obniżały zaufanie).
  phone: '732 455 530',
  phoneHref: 'tel:+48732455530',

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
  // Tekst trafia w każde miejsce strony oznaczone data-daikin-status.
  daikinStatus: 'Autoryzowany Serwis Daikin',
  // Wpis firmy w lokalizatorze producenta – dowód statusu i adresu salonu.
  daikinLocatorUrl: 'https://www.daikin.pl/pl_pl/Znajdz-dystrybutora-Daikin/594010.html',

  // Krótki dowód zaufania przy pierwszym pytaniu quizu (sprawdzić liczby w dniu publikacji).
  trustLine: '4,9★ w Google · 62+ opinii',

  quiz: {
    // Pytanie o kod pocztowy i filtr zasięgu. WYŁĄCZONE na czas porównania 1:1 ze starym landingiem
    // (każdy wysłany formularz = konwersja, dojazd sprawdza doradca). Po teście: true.
    askPostcode: false,
    // Pytanie "Co jeszcze jest ważne?" (dotacja, raty, PV, cisza). Domyślnie wyłączone –
    // te tematy doradca porusza w rozmowie. Włączyć do testu A/B długiej ścieżki.
    askExtras: false,
    // Strona jest dla budujących: quiz zaczyna od „Na jakim etapie jest Twoja budowa?”.
    // Osoby z istniejącym domem przechodzą linkiem „Chodzi o istniejący dom” do wyboru sytuacji.
    // Puste ('') = start od pytania „Od czego zaczynamy?”.
    startSituation: 'budowa'
  },

  privacyUrl: 'https://niezaleznydom.pl/polityka-prywatnosci/',
  googleReviewsUrl: '', // TODO: link do wizytówki Google z opiniami
  daikinUrl: 'https://www.daikin.pl/',

  // Kto oddzwania do leadów – brief: obsługa leadów to jedna osoba.
  advisorName: 'Witold',
  // Realne oczekiwanie co do czasu kontaktu (jedyna negatywna opinia dotyczyła czekania na ofertę).
  // TODO: wpisać realny czas, np. "Dzwonimy w ciągu 1 dnia roboczego."
  contactPromise: 'Dzwonimy w godzinach pracy biura.',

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
  }
};
