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

  privacyUrl: 'https://niezaleznydom.pl/polityka-prywatnosci/', // TODO: sprawdzić adres
  googleReviewsUrl: '', // TODO: link do wizytówki Google z opiniami
  daikinUrl: 'https://www.daikin.pl/',

  // Kto oddzwania do leadów – brief: obsługa leadów to jedna osoba.
  advisorName: 'Witek', // TODO: potwierdzić
  // Realne oczekiwanie co do czasu kontaktu (jedyna negatywna opinia dotyczyła czekania na ofertę).
  // TODO: wpisać realny czas, np. "Oddzwonimy w ciągu 1 dnia roboczego."
  contactPromise: 'Oddzwonimy w godzinach pracy biura, żeby umówić dobór.',

  // Filtr zasięgu po 2 pierwszych cyfrach kodu pocztowego.
  // core   – Wielkopolska, w zasięgu
  // border – ok. 100–160 km od Poznania: przyjmujemy lead, zasięg potwierdza doradca
  // reszta – ekran "poza zasięgiem", lead nie jest liczony jako konwersja
  // TODO: docelowo zastąpić tabelą kodów 3-cyfrowych lub odległością drogową.
  serviceArea: {
    core: ['60', '61', '62', '63', '64'],
    border: ['56', '65', '66', '67', '77', '78', '85', '86', '87', '88', '89', '98']
  },

  // Warianty nagłówka (message match). Wybór: ?v=awaria|modernizacja|budowa|daikin
  // albo automatycznie po słowach w utm_term / utm_campaign / utm_content.
  variants: {
    default: {
      eyebrow: 'Pompy ciepła Daikin · Poznań i do 150 km',
      h1: 'Pompa ciepła policzona dla Twojego domu.',
      h1Accent: 'I ktoś, kto zostanie z Tobą po montażu.',
      lead: 'Moc dobieramy z obliczeń strat ciepła, a nie z metrażu. Montujemy własną ekipą, a po montażu serwisujemy jako Autoryzowany Serwis Daikin, z magazynem części w Poznaniu.'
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
      lead: 'Liczymy straty ciepła na podstawie projektu, koordynujemy montaż z etapami budowy i zostajemy z Tobą na lata jako Autoryzowany Serwis Daikin.'
    },
    daikin: {
      match: /daikin|altherma/i,
      eyebrow: 'Daikin Altherma · Poznań i Wielkopolska',
      h1: 'Pompy ciepła Daikin Altherma z montażem i serwisem.',
      h1Accent: 'Autoryzowany Serwis Daikin z magazynem części w Poznaniu.',
      lead: 'Montujemy wyłącznie Daikin. Dobieramy model z obliczeń strat ciepła, montujemy własną ekipą i serwisujemy po montażu, bez szukania, kto za co odpowiada.'
    }
  }
};
