/*
 * Niezależny Dom – quiz kwalifikujący (zamiast klasycznego formularza).
 * Rola quizu: zmierzyć i posortować leada (segment, pilność, typ domu, zasięg).
 * Przekonywanie robią sekcje strony, nie pytania.
 */
(function () {
  'use strict';

  var C = window.ND_CONFIG || {};
  var root = document.getElementById('quiz');
  if (!root) return;

  var STORE_KEY = 'nd_quiz_v2';
  var TRACK_KEY = 'nd_tracking_v1';

  /* ---------- Ikony (linia 24x24) ---------- */
  var I = {
    alert: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    build: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M12 12v6M9 15h6"/>',
    flame: '<path d="M12 3c.5 3 4.5 4.8 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2.4 1.4-3.6 1.9-5.6.9 1 1.6 1.8 2.6 2.1C12.3 7 12.4 5 12 3z"/>',
    coal: '<path d="m4 15 4-6 5 2 4-3 3 7-5 5H8z"/>',
    pellet: '<circle cx="7" cy="8" r="2"/><circle cx="15" cy="7" r="2"/><circle cx="11" cy="13" r="2"/><circle cx="17" cy="15" r="2"/><circle cx="7" cy="17" r="2"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
    dots: '<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',
    radiator: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7.5 6v12M12 6v12M16.5 6v12M5 20v1M19 20v1"/>',
    floor: '<path d="M3 8c3 0 3 3 6 3s3-3 6-3 3 3 6 3M3 15c3 0 3 3 6 3s3-3 6-3 3 3 6 3"/>',
    both: '<rect x="3" y="3" width="18" height="9" rx="2"/><path d="M8 3v9M12 3v9M16 3v9M3 17c3 0 3 2.5 6 2.5S12 17 15 17s3 2.5 6 2.5"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
    back: '<path d="M15 6l-6 6 6 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'qico') + '" viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || '') + '</svg>';
  }

  /* ---------- Wariant wejścia (ustawiony przez main.js) ---------- */

  /* ---------- Definicja pytań ---------- */
  var notBuild = function (a) { return a.situation !== 'budowa'; };
  var notUrgent = function (a) { return a.situation !== 'awaria'; };

  var STEPS = [
    {
      id: 'situation', type: 'single',
      title: 'Od czego zaczynamy?',
      options: [
        { value: 'budowa', label: 'Buduję dom', sub: 'Mam projekt lub budowa już trwa', icon: 'build' },
        { value: 'modernizacja', label: 'Piec działa, ale chcę go wymienić', sub: 'Dom już stoi', icon: 'swap' },
        { value: 'awaria', label: 'Piec się zepsuł, chcę pompę ciepła zamiast niego', sub: 'Potrzebuję ciepła szybko', icon: 'alert' }
      ]
    },
    {
      id: 'postcode', type: 'postcode', when: askPostcode,
      title: function (a) { return a.situation === 'budowa' ? 'Jaki jest kod pocztowy miejsca budowy?' : 'Gdzie jest dom?'; },
      hint: function (a) {
        return a.situation === 'budowa'
          ? 'Kod działki, nie obecnego mieszkania. Montujemy i serwisujemy do ok. 150 km od Poznania.'
          : 'Montujemy i serwisujemy do ok. 150 km od Poznania. Wystarczy kod pocztowy.';
      }
    },
    {
      id: 'heating', type: 'single', when: notBuild,
      title: 'Czym ogrzewasz dom dziś?',
      hint: 'Od tego zależy m.in., z której dotacji możesz skorzystać.',
      options: [
        { value: 'gaz', label: 'Gaz', icon: 'flame' },
        { value: 'wegiel', label: 'Węgiel lub drewno', icon: 'coal' },
        { value: 'pellet', label: 'Pellet', icon: 'pellet' },
        { value: 'olej', label: 'Olej', icon: 'drop' },
        { value: 'prad', label: 'Prąd', icon: 'bolt' },
        { value: 'inne', label: 'Inne', icon: 'dots' }
      ]
    },
    {
      id: 'buildStage', type: 'single', when: function (a) { return a.situation === 'budowa'; },
      title: function () { return state.preset ? 'Na jakim etapie jest Twoja budowa?' : 'Na jakim etapie jest budowa?'; },
      // Pierwszy krok (kampania o budowie) bez podpowiedzi: pytanie prowadzi wzrok prosto do odpowiedzi.
      hint: function () { return state.preset ? '' : 'Pompę najlepiej zaplanować przed instalacjami i wylewkami. Wtedy dobieramy ją pod projekt.'; },
      options: [
        { value: 'projekt', label: 'Mam projekt' },
        { value: 'sso', label: 'Stan surowy otwarty' },
        { value: 'ssz', label: 'Stan surowy zamknięty' },
        { value: 'wykonczenie', label: 'Instalacje lub wykończenie' }
      ]
    },
    {
      id: 'area', type: 'single',
      title: function (a) { return a.situation === 'budowa' ? 'Jaka powierzchnia domu będzie ogrzewana według projektu?' : 'Ile metrów kwadratowych ogrzewasz?'; },
      hint: function (a) {
        return a.situation === 'budowa'
          ? 'Przedziały pomagają przygotować rozmowę. Moc wynika później z obliczeń zapotrzebowania na ciepło.'
          : 'Metraż to tylko punkt wyjścia. Moc i tak policzymy z obliczeń zapotrzebowania domu na ciepło.';
      },
      options: [
        { value: 'do100', label: 'do 100 m²' },
        { value: '100-150', label: '100–150 m²' },
        { value: '150-200', label: '150–200 m²' },
        { value: '200-250', label: '200–250 m²' },
        { value: '250+', label: 'ponad 250 m²' },
        { value: 'nie-wiem', label: 'Nie wiem' }
      ]
    },
    {
      id: 'insulation', type: 'single', when: function (a) { return a.situation === 'modernizacja'; },
      title: 'Jak ocieplony jest dom?',
      hint: 'Pytamy, bo powiemy Ci wprost, jeśli bez docieplenia pompa się nie opłaci.',
      options: [
        { value: 'ocieplony', label: 'Ocieplony', sub: 'Ściany i dach, dobre okna' },
        { value: 'czesciowo', label: 'Częściowo ocieplony' },
        { value: 'nieocieplony', label: 'Nieocieplony' },
        { value: 'nie-wiem', label: 'Nie wiem' }
      ]
    },
    {
      id: 'emitters', type: 'single', when: notUrgent,
      title: function (a) { return a.situation === 'budowa' ? 'Jakie ogrzewanie planujesz w domu?' : 'Jak grzeje się dom?'; },
      hint: function (a) {
        return a.situation === 'budowa'
          ? 'Od instalacji zależy temperatura wody, a więc dobór i koszt pracy pompy.'
          : 'Przy grzejnikach sprawdzimy, czy wystarczy pompa Daikin grzejąca wodą do 70°C, bez zrywania podłóg.';
      },
      options: [
        { value: 'grzejniki', label: 'Grzejniki', icon: 'radiator' },
        { value: 'podlogowka', label: 'Ogrzewanie podłogowe', icon: 'floor' },
        { value: 'oba', label: 'Podłogówka i grzejniki', icon: 'both' },
        { value: 'nie-wiem', label: 'Nie wiem', icon: 'question' }
      ]
    },
    {
      // Budowa: liczy się, kiedy inwestor wybiera wykonawcę, a nie kiedy ruszy ogrzewanie.
      // Osobny identyfikator kroku, żeby w raportach nie mieszać znaczeń odpowiedzi.
      id: 'contractorChoice', type: 'single', when: function (a) { return a.situation === 'budowa'; },
      title: 'Kiedy chcesz wybrać wykonawcę ogrzewania?',
      hint: 'Termin uruchomienia ogrzewania doradca doprecyzuje w rozmowie.',
      options: [
        { value: 'm1', label: 'W najbliższym miesiącu' },
        { value: 'm2-3', label: 'Za 2–3 miesiące' },
        { value: 'pozniej', label: 'Później' },
        { value: 'nie-wiem', label: 'Jeszcze nie wiem' }
      ]
    },
    {
      id: 'timing', type: 'single', when: function (a) { return notUrgent(a) && notBuild(a); },
      title: 'Kiedy chcesz mieć nowe ogrzewanie?',
      hint: 'Dzięki temu zaplanujemy wizję lokalną i montaż w realnym terminie.',
      options: [
        { value: 'asap', label: 'Jak najszybciej' },
        { value: '3-6', label: 'W ciągu 3–6 miesięcy' },
        { value: '6-12', label: 'W ciągu roku' },
        { value: 'info', label: 'Na razie zbieram informacje' }
      ]
    },
    {
      id: 'extras', type: 'multi',
      when: function (a) { return notUrgent(a) && !!(C.quiz && C.quiz.askExtras); },
      title: 'Co jeszcze jest dla Ciebie ważne?',
      hint: 'Możesz zaznaczyć kilka odpowiedzi albo przejść dalej.',
      options: [
        { value: 'dotacja', label: 'Pomoc z dotacją' },
        { value: 'raty', label: 'Finansowanie w ratach' },
        { value: 'pv', label: 'Fotowoltaika lub magazyn energii' },
        { value: 'cisza', label: 'Cicha praca, bo sąsiedzi są blisko' }
      ]
    },
    {
      // Zamiast kodu pocztowego (askPostcode: false): tylko informacja dla doradcy przed telefonem, bez filtra.
      id: 'region', type: 'single', when: function () { return !askPostcode(); },
      title: function (a) { return a.situation === 'budowa' ? 'Gdzie budujesz dom?' : 'Gdzie jest dom?'; },
      options: [
        { value: 'wielkopolska', label: 'Wielkopolska' },
        { value: 'inne', label: 'Inne' }
      ]
    },
    {
      // Nagłówek i jedno zdanie liczone z AKTUALNYCH odpowiedzi (nie z reklamy wejściowej) – patrz contactLine().
      id: 'contact', type: 'contact',
      title: function () { return contactTitle(activeAnswers()); },
      hint: function () { return contactLine(activeAnswers()); }
    }
  ];

  var LABELS = {};
  STEPS.forEach(function (s) {
    if (s.options) {
      LABELS[s.id] = {};
      s.options.forEach(function (o) { LABELS[s.id][o.value] = o.label; });
    }
  });

  /* ---------- Stan ---------- */
  var state = load() || fresh();
  function fresh() {
    var st = { answers: {}, stepId: 'situation', zone: null, started: false, done: false, outOfArea: false, borderNotice: false, borderAck: false, pendingEventId: null, preset: false };
    // Strona dla budujących (config quiz.startSituation): bez pytania o sytuację, od razu etap budowy.
    // Link „Chodzi o istniejący dom” wraca do wyboru sytuacji.
    var pre = C.quiz && C.quiz.startSituation;
    if (pre) {
      st.answers.situation = pre; st.preset = true;
      var list = STEPS.filter(function (s) { return s.id !== 'situation' && (!s.when || s.when(st.answers)); });
      st.stepId = list[0].id;
    }
    return st;
  }
  function load() {
    try { var s = JSON.parse(sessionStorage.getItem(STORE_KEY)); return s && s.answers ? s : null; } catch (e) { return null; }
  }
  function save() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* prywatny tryb */ } }

  function val(x) { return typeof x === 'function' ? x(state.answers) : x; }
  function stepById(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i]; return STEPS[0]; }
  // Pytanie o kod pocztowy można wyłączyć (quiz.askPostcode: false) – np. do porównania 1:1 ze starym LP.
  // Wtedy nie ma filtra zasięgu: każdy lead jest konwersją, a dojazd sprawdza doradca w rozmowie.
  function askPostcode() { return !(C.quiz && C.quiz.askPostcode === false); }
  // Odpowiedzi tylko z kroków aktywnych na obecnej ścieżce. Po cofnięciu i zmianie sytuacji stare odpowiedzi
  // (np. etap budowy po przejściu na awarię) nie wpływają na tekst, ocenę ani payload.
  function activeAnswers() {
    var a = state.answers, out = {};
    var ids = activeSteps().map(function (s) { return s.id; });
    Object.keys(a).forEach(function (k) {
      if (k === 'situation' || k === 'contact' || k === 'postcode' || ids.indexOf(k) > -1) out[k] = a[k];
    });
    return out;
  }
  function activeSteps() { return STEPS.filter(function (s) { return !(state.preset && s.id === 'situation') && (!s.when || s.when(state.answers)); }); }

  /* ---------- Śledzenie ---------- */
  captureTracking();
  function captureTracking() {
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'v'];
    var p = new URLSearchParams(location.search);
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem(TRACK_KEY)) || {}; } catch (e) { /* */ }
    var changed = false;
    keys.forEach(function (k) { if (p.get(k) && !stored[k]) { stored[k] = p.get(k); changed = true; } });
    if (!stored.landing_url) { stored.landing_url = location.href; stored.referrer = document.referrer || ''; changed = true; }
    if (changed) try { sessionStorage.setItem(TRACK_KEY, JSON.stringify(stored)); } catch (e) { /* */ }
  }
  function getTracking() {
    var t = {};
    try { t = JSON.parse(sessionStorage.getItem(TRACK_KEY)) || {}; } catch (e) { /* */ }
    t.fbp = cookie('_fbp');
    t.fbc = cookie('_fbc') || (t.fbclid ? 'fb.1.' + Date.now() + '.' + t.fbclid : '');
    return t;
  }
  function cookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function track(event, data) {
    window.dataLayer = window.dataLayer || [];
    var payload = { event: event };
    for (var k in data) payload[k] = data[k];
    window.dataLayer.push(payload);
  }

  /* ---------- Zasięg ---------- */
  function zoneFor(code) {
    var area = C.serviceArea || {};
    var d = String(code).replace(/\D/g, '');
    var hit = function (list) { return (list || []).some(function (pre) { return d.indexOf(pre) === 0; }); };
    if (hit(area.in)) return 'in';
    if (hit(area.border)) return 'border';
    return 'out';
  }

  /* ---------- Ocena leada ----------
   * Trzy osobne rzeczy:
   *  - callback_priority:   jak szybko oddzwonić (pilny = brak ogrzewania)
   *  - qualification_status: czy lead może być kwalifikowany (dojazd potwierdzony?)
   *  - lead_score / lead_grade: dopasowanie do oferty (do kalibracji po ~100 rozmowach)
   * Ostateczne "kwalifikowany" nadaje doradca po rozmowie (CRM -> import do Google/Meta).
   */
  // SCORE_VERSION w payloadzie pozwala interpretować starsze zgłoszenia (v1: budowa pytała o termin uruchomienia).
  var SCORE_VERSION = 2;
  function score(a) {
    var s = 0;
    // Termin decyzji – ta sama waga dla wszystkich sytuacji; awaria = "teraz", ale nie więcej niż pilna wymiana planowa.
    if (a.situation === 'awaria') s += 30;
    if (a.situation === 'modernizacja') {
      if (a.timing === 'asap' || a.timing === '3-6') s += 30;
      else if (a.timing === '6-12') s += 10;
      else if (a.timing === 'info') s -= 10;
    }
    if (a.situation !== 'budowa' && ['wegiel', 'gaz', 'pellet', 'olej'].indexOf(a.heating) > -1) s += 20;
    if (a.insulation === 'ocieplony') s += 10;
    if (a.insulation === 'nieocieplony') s -= 10;
    // Budowa: określony etap + wybór wykonawcy w najbliższym miesiącu = wysoki priorytet handlowy,
    // także gdy ogrzewanie ruszy dopiero w kolejnym sezonie.
    if (a.situation === 'budowa') {
      if (a.buildStage) s += 20;
      if (a.contractorChoice === 'm1') s += 40;
      else if (a.contractorChoice === 'm2-3') s += 20;
      else if (a.contractorChoice === 'nie-wiem') s -= 10;
    }
    var ex = a.extras || [];
    if (ex.indexOf('pv') > -1) s += 10;
    if (ex.indexOf('dotacja') > -1) s += 5;
    return { score: s, grade: s >= 50 ? 'A' : s >= 25 ? 'B' : 'C' };
  }
  function qualification() {
    return askPostcode() && state.zone === 'in' ? 'wstepnie_kwalifikowany' : 'do_potwierdzenia_dojazdu';
  }

  /* ---------- Wnioski dla klienta (bez cen i bez mocy "z metrażu") ---------- */
  function insights(a) {
    var out = [];
    var build = a.situation === 'budowa';
    if (a.situation === 'awaria') {
      out.push({ t: 'Wymiana od 9 dni', d: 'Przy awarii działamy w najkrótszym trybie. Jeśli w domu jest już zimno, nie czekaj na nasz telefon i zadzwoń sam.' });
    }
    if (build) {
      if (a.buildStage === 'projekt') out.push({ t: 'Dobór na etapie projektu', d: 'Omówimy projekt i powiemy, które materiały przydadzą się do wyceny. Jeśli masz rzuty domu, przygotuj je do rozmowy.' });
      else if (a.buildStage === 'wykonczenie') out.push({ t: 'Instalacje już ruszyły', d: 'Omówimy, co zostało już wykonane i co trzeba uzgodnić przed montażem.' });
      else out.push({ t: 'Budowa w toku', d: 'Omówimy harmonogram i ustalimy, co przygotować na budowie, zanim powstaną instalacje i wylewki.' });
      if (a.emitters === 'oba') out.push({ t: 'Podłogówka i grzejniki', d: 'Planujesz oba rozwiązania. Omówimy, jak połączyć je w projekcie ogrzewania.' });
      else if (a.emitters === 'podlogowka') out.push({ t: 'Ogrzewanie podłogowe', d: 'Ustalimy, co uzgodnić w projekcie ogrzewania przed wylewkami.' });
      else if (a.emitters === 'grzejniki') out.push({ t: 'Grzejniki', d: 'Omówimy, jak dobrać grzejniki razem z pompą w projekcie ogrzewania.' });
      else if (a.emitters === 'nie-wiem') out.push({ t: 'Instalacja do wyboru', d: 'Omówimy warianty: podłogówkę, grzejniki albo połączenie obu, i co każdy z nich oznacza dla doboru pompy.' });
    } else if (a.emitters === 'grzejniki' || a.emitters === 'oba') {
      out.push({ t: 'Grzejniki nie przekreślają pompy', d: 'Sprawdzimy, czy wystarczy pompa Daikin grzejąca wodą do 70°C. Często działa bez zrywania podłóg.' });
    } else if (a.emitters === 'podlogowka') {
      out.push({ t: 'Podłogówka to dobry punkt wyjścia', d: 'Niska temperatura wody sprzyja pracy pompy. Moc i tak policzymy z obliczeń, nie z metrażu.' });
    }
    if (a.insulation === 'nieocieplony' || a.insulation === 'czesciowo') {
      out.push({ t: 'Uczciwie o ociepleniu', d: 'W słabo ocieplonym domu pompa może się nie opłacić bez docieplenia. Na miejscu powiemy wprost, od czego zacząć.' });
    }
    if (a.situation === 'modernizacja' || (a.situation === 'awaria' && a.heating && a.heating !== 'prad')) {
      out.push({ t: 'Dotacja: Czyste Powietrze', d: 'Dla istniejących domów do 35,2 tys. zł na pompę powietrze-woda przy spełnieniu warunków programu. Sprawdzimy, czy się kwalifikujesz, i poprowadzimy wniosek.' });
    }
    if (build) {
      out.push({ t: 'Dotacja: Moje Ciepło', d: 'Dla nowych domów do 7 tys. zł na powietrzną pompę ciepła przy spełnieniu warunków. Wniosek składa się po uruchomieniu pompy, a nabór jest ograniczony budżetem, więc sprawdzimy jego stan.' });
    }
    var ex = a.extras || [];
    if (ex.indexOf('pv') > -1) out.push({ t: 'Pompa + fotowoltaika + magazyn', d: 'Policzymy cały system pod jedną odpowiedzialność. Na magazyn energii jest PME2 (do 19 tys. zł, refundacja: najpierw płacisz).' });
    if (ex.indexOf('raty') > -1) out.push({ t: 'Rata zamiast rachunku', d: 'Przedstawimy kredyt lub leasing przez współpracującego brokera.' });
    if (ex.indexOf('cisza') > -1) out.push({ t: 'Cisza za płotem', d: 'Zaplanujemy ustawienie jednostki zewnętrznej, a pracującej pompy możesz posłuchać w naszym salonie w Poznaniu.' });
    if (state.zone === 'border') out.unshift({ t: 'Najpierw potwierdzimy dojazd', d: 'Twój adres jest na granicy obszaru, w którym montujemy i serwisujemy. Doradca zacznie rozmowę od sprawdzenia dojazdu i warunków serwisu.' });
    return out;
  }

  /* Co dalej – zależnie od sytuacji i etapu budowy (oględziny tylko tam, gdzie mają sens). */
  function nextSteps(a) {
    if (a.situation === 'budowa') {
      var first = a.buildStage === 'projekt'
        ? 'Rozmowa o projekcie i harmonogramie budowy. Powiemy, które materiały przydadzą się do wyceny.'
        : a.buildStage === 'wykonczenie'
          ? 'Rozmowa o tym, co zostało już wykonane i co trzeba uzgodnić przed montażem. W razie potrzeby umówimy wizytę na budowie.'
          : 'Rozmowa o etapie budowy i harmonogramie kolejnych prac. W razie potrzeby umówimy wizytę na budowie.';
      return [first,
        'Obliczenia zapotrzebowania domu na ciepło z projektu i warianty do wyceny.',
        'Uzgodnienie przygotowań na budowie, montaż i uruchomienie pompy.'];
    }
    return ['Rozmowa, w której potwierdzimy Twoje odpowiedzi i ustalimy termin wizyty.',
      'Oględziny domu i obliczenia zapotrzebowania na ciepło. Dopiero wtedy dobieramy moc.',
      'Warianty i oferta bez presji. Decyzja należy do Ciebie.'];
  }

  /* ---------- Render ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function render(focus) {
    if (state.done) return renderDone(focus);
    if (state.outOfArea) return renderOut(focus);
    if (state.borderNotice) return renderBorder(focus);
    var step = stepById(state.stepId);
    var list = activeSteps();
    var idx = Math.max(0, list.indexOf(step));
    var total = list.length;
    var a = state.answers;
    var html = '';

    html += '<div class="quiz__head">';
    if (idx > 0) html += '<button type="button" class="quiz__back" data-back>' + icon('back') + '<span>Wstecz</span></button>';
    else if (state.preset) html += '<button type="button" class="quiz__switch" data-unpreset>Chodzi o istniejący dom</button>';
    // Łączna liczba kroków zależy od sytuacji (budowa 7, wymiana 8, awaria 5). Przed wyborem pokazujemy ścieżkę
    // ścieżki budowy, potem licznik się aktualizuje.
    var known = !!a.situation;
    if (!known) {
      var guess = 'budowa';
      total = STEPS.filter(function (s) { return !s.when || s.when({ situation: guess }); }).length;
    }
    html += '<span class="quiz__count mono">Krok ' + (idx + 1) + ' z ' + total + (idx === 0 ? ' · ok. 2 min' : '') + '</span>';
    html += '</div>';
    var pct = Math.round(((idx + 1) / total) * 100);
    html += '<div class="quiz__bar" role="progressbar" aria-label="Postęp quizu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>';

    html += '<div class="quiz__body">';
    html += '<h2 class="quiz__title" tabindex="-1">' + esc(val(step.title)) + '</h2>';
    if (step.hint) html += '<p class="quiz__hint">' + esc(val(step.hint)) + '</p>';

    if (step.type === 'single' || step.type === 'multi') {
      var multi = step.type === 'multi';
      var cur = a[step.id];
      var opts = step.options;
      var hasIcons = opts.some(function (o) { return o.icon; });
      var cols = opts.length > 4 || (!hasIcons && opts.length === 4) ? ' tiles--2' : '';
      if (step.id === 'situation') cols = ' tiles--1';
      html += '<div class="tiles' + cols + (hasIcons ? ' tiles--icons' : '') + '" role="' + (multi ? 'group' : 'radiogroup') + '" aria-label="' + esc(val(step.title)) + '">';
      opts.forEach(function (o) {
        var on = multi ? (cur || []).indexOf(o.value) > -1 : cur === o.value;
        html += '<button type="button" class="tile' + (on ? ' is-on' : '') + '" data-opt="' + esc(o.value) + '" role="' + (multi ? 'checkbox' : 'radio') + '" aria-checked="' + on + '">';
        if (o.icon) html += '<span class="tile__ico">' + icon(o.icon) + '</span>';
        html += '<span class="tile__txt"><span class="tile__label">' + esc(o.label) + '</span>' + (o.sub ? '<span class="tile__sub">' + esc(o.sub) + '</span>' : '') + '</span>';
        if (multi) html += '<span class="tile__check">' + icon('check') + '</span>';
        html += '</button>';
      });
      html += '</div>';
      // Dowód zaufania pod odpowiedziami pierwszego kroku (nie między pytaniem a odpowiedziami).
      if (idx === 0 && C.trustLine) {
        var tl = esc(C.trustLine).replace('★', '<span class="stars" aria-hidden="true">★</span>');
        html += C.googleReviewsUrl
          ? '<a class="quiz__trust" href="' + esc(C.googleReviewsUrl) + '" target="_blank" rel="noopener">' + tl + '</a>'
          : '<p class="quiz__trust">' + tl + '</p>';
      }
      if (multi) html += '<button type="button" class="btn btn--primary btn--block quiz__next" data-next>' + ((cur || []).length ? 'Dalej' : 'Pomiń') + '</button>';
    }

    if (step.type === 'postcode') {
      html += '<form class="pc" data-pc novalidate>';
      html += '<label class="field__label" for="nd-pc">Kod pocztowy</label>';
      html += '<div class="pc__row"><span class="pc__ico">' + icon('pin') + '</span><input id="nd-pc" class="input input--pc" name="postcode" inputmode="numeric" autocomplete="postal-code" placeholder="np. 62-020" maxlength="6" value="' + esc(a.postcode || '') + '" aria-describedby="nd-pc-err"></div>';
      html += '<p class="field__err" id="nd-pc-err" role="alert"></p>';
      html += '<button type="submit" class="btn btn--primary btn--block">Dalej</button>';
      html += '</form>';
    }

    if (step.type === 'contact') html += contactForm();

    html += '</div>';
    root.setAttribute('data-step', step.id);
    root.innerHTML = html;
    bind(step);
    if (focus) focusTitle();
  }

  /* ---------- Ekran kontaktu: nagłówek i jedno zdanie zależne od odpowiedzi ----------
     Tabela do zatwierdzenia przez doradcę: docs/kontakt-zdania.md. Zmiana tutaj = zmiana tam. */
  function advisor() { return C.advisorName || 'Nasz doradca'; }
  function contactTitle(a) {
    var who = advisor();
    if (a.situation === 'budowa') return who + ' oddzwoni w sprawie Twojej budowy';
    if (a.situation === 'modernizacja') return who + ' oddzwoni w sprawie wymiany pieca';
    if (a.situation === 'awaria') return who + ' oddzwoni w sprawie awarii pieca';
    return who + ' oddzwoni w sprawie Twojego domu';
  }
  // Zasada: najpierw aktualna ścieżka klienta (activeAnswers), potem PIERWSZY pasujący wiersz, zawsze jeden komunikat.
  // Kolejność wierszy = kolejność w docs/kontakt-zdania.md. „Podłogówka i grzejniki” liczy się jako podłogówka;
  // „Nie wiem” o ogrzewaniu to nie deklaracja braku podłogówki, więc daje ogólne zdanie dla etapu.
  var CONTACT_RULES = [
    { when: function (a) { return a.situation === 'budowa' && a.buildStage === 'wykonczenie'; },
      line: function () { return 'Omówicie, co jest już gotowe i co trzeba jeszcze uzgodnić przed montażem pompy.'; } },
    { when: function (a) { return a.situation === 'budowa' && ['projekt', 'sso', 'ssz'].indexOf(a.buildStage) > -1 && (a.emitters === 'podlogowka' || a.emitters === 'oba'); },
      line: function () { return 'Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać.'; } },
    { when: function (a) { return a.situation === 'budowa' && a.buildStage === 'projekt'; },
      line: function (who) { return who + ' podpowie, które części projektu przydadzą się do wyceny. Nie musisz ich teraz wysyłać.'; } },
    { when: function (a) { return a.situation === 'budowa' && (a.buildStage === 'sso' || a.buildStage === 'ssz'); },
      line: function () { return 'Omówicie, co przygotować pod pompę na kolejnym etapie budowy.'; } },
    { when: function (a) { return a.situation === 'modernizacja' && (a.insulation === 'nieocieplony' || a.insulation === 'czesciowo'); },
      line: function () { return 'Porozmawiacie o ociepleniu domu i o tym, co warto sprawdzić przed decyzją o wymianie pieca.'; } },
    { when: function (a) { return a.situation === 'modernizacja' && (a.emitters === 'grzejniki' || a.emitters === 'oba'); },
      line: function (who) { return who + ' wyjaśni, jak ocenimy, czy Twoje obecne grzejniki nadają się do pracy z pompą ciepła.'; } },
    // Awaria: bez obietnicy terminu; przycisk „Zadzwoń” zostaje nad formularzem.
    { when: function (a) { return a.situation === 'awaria'; },
      line: function () { return 'Omówicie, co można zrobić po awarii i jaki termin wymiany wchodzi w grę.'; } }
  ];
  function contactLine(a) {
    var who = advisor();
    for (var i = 0; i < CONTACT_RULES.length; i++) {
      if (CONTACT_RULES[i].when(a)) return CONTACT_RULES[i].line(who);
    }
    return who + ' omówi z Tobą kolejne kroki i powie, czego potrzebujemy do wyceny.';
  }

  function contactForm() {
    var a = state.answers;
    var c = a.contact || {};
    var urgent = a.situation === 'awaria';
    // Przy awarii najpierw telefon, bez podsumowania – liczy się czas.
    var border = state.zone === 'border';
    var h = '';
    if (border) {
      h += '<div class="notice"><strong>Najpierw potwierdzimy, czy dojeżdżamy pod ten adres.</strong> Kod ' + esc(a.postcode) + ' jest na granicy naszego obszaru. Doradca zacznie rozmowę od sprawdzenia dojazdu i warunków serwisu.</div>';
    }
    if (urgent) {
      h += '<a class="btn btn--dark btn--block quiz__call" data-phone-loc="quiz_kontakt_awaria" href="' + esc(C.phoneHref || 'tel:+48732455530') + '">' + icon('phone', 'ico') + ' <span>Pilne? Zadzwoń: <span class="nowrap">' + esc(C.phone) + '</span></span></a>';
      h += '<p class="quiz__or mono">albo zostaw numer, a oddzwonimy</p>';
    }
    h += '<form class="contact" data-contact novalidate>';
    h += field('name', 'Imię', 'text', c.name, 'given-name', '');
    if (border) h += field('city', 'Miejscowość', 'text', c.city, 'address-level2', 'Żeby sprawdzić dojazd przed rozmową.');
    // Kto i po co oddzwoni – w nagłówku i zdaniu pod nim, bez dopisków pod polami.
    h += field('phone', 'Telefon', 'tel', c.phone, 'tel', '', '+48 ');
    h += field('email', 'E-mail (opcjonalnie)', 'email', c.email, 'email', '');
    // Zgoda na kontakt telefoniczny w sprawie zapytania – wymagana i zawsze widoczna (decyzja firmy).
    // Jedna, wymagana i widoczna zgoda (decyzja firmy). Link do polityki prywatności w jej treści.
    h += '<label class="check check--req"><input type="checkbox" id="nd-contact_phone" name="contact_phone"' + (c.contactConsent ? ' checked' : '') + ' aria-describedby="nd-contact_phone-err"><span>' + esc(CONTACT_CONSENT) + ' <a href="' + esc(C.privacyUrl || '#') + '" target="_blank" rel="noopener">Polityka prywatności</a>.</span></label>';
    h += '<p class="field__err" id="nd-contact_phone-err" role="alert"></p>';
    h += '<p class="legal">Administratorem danych jest ' + esc(((C.company && C.company.name) || 'Niezależny Dom Sp. z o.o.').replace(/\.$/, '')) + '. Dane przetwarzamy, żeby odpowiedzieć na Twoje zapytanie i przygotować dobór.</p>';
    h += '<button type="submit" class="btn btn--primary btn--block btn--lg" data-submit>Proszę o telefon</button>';
    h += '<p class="field__err field__err--form" role="alert" data-form-err></p>';
    h += '<p class="quiz__foot">' + esc(C.contactPromise || '') + '</p>';
    h += '</form>';
    return h;
  }
  function field(name, label, type, value, ac, help, placeholder) {
    var id = 'nd-' + name;
    return '<div class="field"><label class="field__label" for="' + id + '">' + label + '</label>' +
      '<input class="input" id="' + id + '" name="' + name + '" type="' + type + '" autocomplete="' + ac + '"' +
      (type === 'tel' ? ' inputmode="tel"' : '') + (placeholder ? ' placeholder="' + placeholder + '"' : '') +
      ' value="' + esc(value || '') + '" aria-describedby="' + (help ? id + '-help ' : '') + id + '-err">' +
      (help ? '<p class="field__help" id="' + id + '-help">' + help + '</p>' : '') + '<p class="field__err" id="' + id + '-err" role="alert"></p></div>';
  }
  var CONTACT_CONSENT = 'Zgadzam się na kontakt telefoniczny i mailowy.';

  function renderOut(focus) {
    root.setAttribute('data-step', 'out');
    var html = '<div class="quiz__head"><button type="button" class="quiz__back" data-back>' + icon('back') + '<span>Zmień kod</span></button></div>';
    html += '<div class="quiz__body quiz__body--center">';
    html += '<span class="quiz__badge">' + icon('pin') + '</span>';
    html += '<h2 class="quiz__title" tabindex="-1">Do Twojej miejscowości nie dojedziemy z taką jakością, jakiej oczekujesz</h2>';
    html += '<p class="quiz__hint">Montujemy i serwisujemy do ok. 150 km od Poznania, bo po montażu chcemy być blisko, gdy coś się stanie. Przy pompie ciepła serwis jest ważniejszy niż sam montaż.</p>';
    html += '<p class="quiz__hint">Poszukaj autoryzowanego instalatora Daikin bliżej siebie na <a class="link" href="' + esc(C.daikinUrl || 'https://www.daikin.pl/') + '" target="_blank" rel="noopener">stronie producenta</a>.</p>';
    html += '<p class="quiz__hint">Myślisz, że to pomyłka? Zadzwoń: <a class="link" data-phone-loc="quiz_poza_zasiegiem" href="' + esc(C.phoneHref) + '">' + esc(C.phone) + '</a>.</p>';
    html += '</div>';
    root.innerHTML = html;
    root.querySelector('[data-back]').addEventListener('click', function () { state.outOfArea = false; save(); render(true); });
    if (focus) focusTitle();
  }

  function renderBorder(focus) {
    root.setAttribute('data-step', 'border');
    var html = '<div class="quiz__head"><button type="button" class="quiz__back" data-back>' + icon('back') + '<span>Zmień kod</span></button></div>';
    html += '<div class="quiz__body quiz__body--center">';
    html += '<span class="quiz__badge">' + icon('pin') + '</span>';
    html += '<h2 class="quiz__title" tabindex="-1">Najpierw potwierdzimy, czy dojeżdżamy pod ten adres</h2>';
    html += '<p class="quiz__hint">Kod ' + esc(state.answers.postcode) + ' jest na granicy obszaru, w którym montujemy i serwisujemy. Po montażu chcemy być blisko, gdy coś się stanie, dlatego dojazd i warunki serwisu sprawdzamy przed wyceną.</p>';
    html += '<p class="quiz__hint">Możesz dokończyć quiz. Doradca zacznie rozmowę od potwierdzenia dojazdu.</p>';
    html += '<button type="button" class="btn btn--primary btn--block quiz__next" data-continue>Rozumiem, dalej</button>';
    html += '</div>';
    root.innerHTML = html;
    root.querySelector('[data-back]').addEventListener('click', function () { state.borderNotice = false; save(); render(true); });
    root.querySelector('[data-continue]').addEventListener('click', function () {
      state.borderNotice = false; state.borderAck = true; save();
      next('postcode');
    });
    if (focus) focusTitle();
  }

  function renderDone(focus) {
    root.setAttribute('data-step', 'done');
    var a = activeAnswers();
    var name = (a.contact && a.contact.name) || '';
    var urgent = a.situation === 'awaria';
    var list = insights(a);
    var html = '<div class="quiz__body quiz__body--done">';
    html += '<span class="quiz__badge quiz__badge--ok">' + icon('check') + '</span>';
    html += '<h2 class="quiz__title" tabindex="-1">Dziękujemy' + (name ? ', ' + esc(name) : '') + '. Mamy wszystko, czego potrzebujemy.</h2>';
    // Szczegóły (co przygotować) są w kartach "Co omówimy" – tu tylko krótka zapowiedź telefonu.
    var why = a.situation === 'budowa'
      ? 'żeby porozmawiać o projekcie i terminie prac.'
      : 'żeby ustalić, co trzeba sprawdzić w Twoim domu do wyceny.';
    html += '<p class="quiz__hint">Oddzwoni ' + esc(C.advisorName || 'nasz doradca') + ', ' + esc(why) + ' ' + esc(C.contactPromise || '') + '</p>';
    if (urgent) html += '<a class="btn btn--primary btn--block" data-phone-loc="quiz_podziekowanie_awaria" href="' + esc(C.phoneHref) + '">' + icon('phone', 'ico') + ' Zimno w domu? Zadzwoń: ' + esc(C.phone) + '</a>';
    if (list.length) {
      html += '<h3 class="quiz__sub mono">' + (a.situation === 'budowa' ? 'Co omówimy' : 'Co już wiemy o Twoim domu') + '</h3><ul class="insights">';
      list.forEach(function (p) { html += '<li><strong>' + esc(p.t) + '</strong><span>' + esc(p.d) + '</span></li>'; });
      html += '</ul>';
    }
    html += '<h3 class="quiz__sub mono">Co dalej</h3><ol class="next">';
    nextSteps(a).forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
    html += '</ol>';
    html += '<button type="button" class="btn btn--link" data-restart>Wypełnij od nowa</button>';
    html += '</div>';
    root.innerHTML = html;
    root.querySelector('[data-restart]').addEventListener('click', function () { state = fresh(); save(); render(true); });
    if (focus) focusTitle();
  }

  function focusTitle() {
    var t = root.querySelector('.quiz__title');
    if (t) t.focus({ preventScroll: true });
    var r = root.getBoundingClientRect();
    if (r.top < 0 || r.top > window.innerHeight * 0.6) {
      var y = window.scrollY + r.top - 80;
      window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  }
  function reduceMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ---------- Zdarzenia ---------- */
  function bind(step) {
    var back = root.querySelector('[data-back]');
    if (back) back.addEventListener('click', goBack);
    var unp = root.querySelector('[data-unpreset]');
    if (unp) unp.addEventListener('click', function () {
      // Z kampanii o budowie trafił ktoś z istniejącym domem: wracamy do pytania o sytuację.
      state.preset = false; delete state.answers.situation; state.stepId = 'situation';
      track('quiz_switch_existing_house', {});
      save(); render(true);
    });

    if (step.type === 'single') {
      var locked = false; // jedno pytanie = jedno przejście (szybkie podwójne kliknięcie nie pomija kroku)
      root.querySelectorAll('[data-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (locked) return;
          locked = true;
          var v = b.getAttribute('data-opt');
          answer(step.id, v);
          root.querySelectorAll('[data-opt]').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-checked', 'false'); });
          b.classList.add('is-on'); b.setAttribute('aria-checked', 'true');
          setTimeout(function () { next(step.id); }, reduceMotion() ? 0 : 180);
        });
      });
    }

    if (step.type === 'multi') {
      var btnNext = root.querySelector('[data-next]');
      root.querySelectorAll('[data-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-opt');
          var arr = (state.answers[step.id] || []).slice();
          var i = arr.indexOf(v);
          if (i > -1) arr.splice(i, 1); else arr.push(v);
          state.answers[step.id] = arr; save();
          var on = arr.indexOf(v) > -1;
          b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on));
          btnNext.textContent = arr.length ? 'Dalej' : 'Pomiń';
        });
      });
      btnNext.addEventListener('click', function () {
        if (!state.answers[step.id]) state.answers[step.id] = [];
        trackStep(step); next(step.id);
      });
    }

    if (step.type === 'postcode') {
      var form = root.querySelector('[data-pc]');
      var input = form.querySelector('input');
      var err = form.querySelector('.field__err');
      input.addEventListener('input', function () {
        var d = input.value.replace(/\D/g, '').slice(0, 5);
        input.value = d.length > 2 ? d.slice(0, 2) + '-' + d.slice(2) : d;
        if (err.textContent && /^\d{2}-\d{3}$/.test(input.value)) { err.textContent = ''; input.removeAttribute('aria-invalid'); }
      });
      if (!('ontouchstart' in window)) setTimeout(function () { input.focus({ preventScroll: true }); }, 50);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (!/^\d{2}-\d{3}$/.test(v)) {
          err.textContent = 'Wpisz kod w formacie 00-000.';
          input.setAttribute('aria-invalid', 'true');
          input.focus();
          return;
        }
        if (state.answers.postcode !== v) state.borderAck = false;
        state.answers.postcode = v;
        state.zone = zoneFor(v);
        save();
        if (state.zone === 'out') {
          state.outOfArea = true; save();
          track('quiz_out_of_area', { postcode_prefix: v.slice(0, 3) });
          render(true);
          return;
        }
        trackStep(step);
        if (state.zone === 'border' && !state.borderAck) {
          state.borderNotice = true; save();
          track('quiz_border_area', { postcode_prefix: v.slice(0, 3) });
          render(true);
          return;
        }
        next(step.id);
      });
    }

    if (step.type === 'contact') bindContact();
  }

  function answer(id, v) {
    if (!state.started) { state.started = true; track('quiz_start', { segment: id === 'situation' ? v : state.answers.situation }); }
    state.answers[id] = v;
    save();
    trackStep(stepById(id));
  }
  function trackStep(step) {
    var list = activeSteps();
    var a = state.answers[step.id];
    track('quiz_step', { step_id: step.id, step_index: list.indexOf(step) + 1, step_answer: Array.isArray(a) ? a.join(',') : (step.id === 'postcode' ? (a || '').slice(0, 3) : a) });
  }
  function next(fromId) {
    if (fromId && fromId !== state.stepId) return; // przejście z tego kroku już się odbyło
    var list = activeSteps();
    var i = list.indexOf(stepById(state.stepId));
    if (i < list.length - 1) { state.stepId = list[i + 1].id; save(); render(true); }
  }
  function goBack() {
    var list = activeSteps();
    var i = list.indexOf(stepById(state.stepId));
    if (i > 0) { state.stepId = list[i - 1].id; save(); render(true); }
  }

  /* ---------- Formularz kontaktowy ---------- */
  var V = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Podaj imię.'; },
    phone: function (v) { return normPhone(v) ? '' : 'Podaj numer telefonu (9 cyfr).'; },
    city: function (v) { return v.trim().length >= 2 ? '' : 'Podaj miejscowość, żebyśmy mogli sprawdzić dojazd.'; },
    email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Sprawdź adres e-mail.'; }
  };
  function normPhone(v) {
    var d = String(v).replace(/\D/g, '');
    if (d.length === 11 && d.indexOf('48') === 0) d = d.slice(2);
    return /^\d{9}$/.test(d) ? '+48' + d : '';
  }
  function formatPhone(v) {
    var t = v.trim();
    var hasPrefix = /^\+48/.test(t);
    var d = (hasPrefix ? t.slice(3) : t).replace(/\D/g, '');
    if (!hasPrefix && d.indexOf('48') === 0 && d.length > 9) d = d.slice(2);
    d = d.slice(0, 9);
    var parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean);
    return parts.length ? '+48 ' + parts.join(' ') : '';
  }

  function bindContact() {
    var form = root.querySelector('[data-contact]');
    var fields = ['name', 'phone', 'email'];
    if (form.elements.city) fields.splice(1, 0, 'city');
    fields.forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener('blur', function () { showErr(el, V[n](el.value)); persist(form); });
      el.addEventListener('input', function () {
        if (n === 'phone') {
          // Formatujemy tylko, gdy kursor jest na końcu – nie przeszkadzamy w poprawkach w środku.
          if (el.selectionStart === el.value.length) {
            var f = formatPhone(el.value);
            if (f !== el.value) el.value = f;
          }
        }
        if (el.getAttribute('aria-invalid') === 'true' && !V[n](el.value)) showErr(el, '');
      });
    });
    form.elements.contact_phone.addEventListener('change', function () {
      if (this.checked) { showErr(this, ''); this.parentNode.setAttribute('aria-invalid', 'false'); }
      persist(form);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (n) {
        var el = form.elements[n];
        var m = V[n](el.value);
        showErr(el, m);
        if (m && !firstBad) firstBad = el;
      });
      var cc = form.elements.contact_phone;
      var ccErr = cc.checked ? '' : 'Zaznacz zgodę, żebyśmy mogli do Ciebie oddzwonić.';
      showErr(cc, ccErr);
      cc.parentNode.setAttribute('aria-invalid', ccErr ? 'true' : 'false');
      if (ccErr && !firstBad) firstBad = cc;
      if (firstBad) { firstBad.focus(); return; }
      persist(form);
      // Wysyłka wymaga sprawdzonej lokalizacji – bez kodu w zasięgu wracamy do pytania o kod.
      if (askPostcode() && (!state.answers.postcode || (state.zone !== 'in' && state.zone !== 'border'))) {
        state.stepId = 'postcode'; save(); render(true);
        return;
      }
      submit(form);
    });
  }
  function showErr(el, msg) {
    var err = document.getElementById(el.id + '-err');
    if (err) err.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  function persist(form) {
    state.answers.contact = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      city: form.elements.city ? form.elements.city.value.trim() : '',
      contactConsent: !!(form.elements.contact_phone && form.elements.contact_phone.checked)
    };
    save();
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function buildPayload(form) {
    var a = activeAnswers();
    var sc = score(a);
    var readable = {};
    Object.keys(a).forEach(function (k) {
      if (k === 'contact' || k === 'postcode') return;
      var v = a[k];
      readable[k] = Array.isArray(v) ? v.map(function (x) { return (LABELS[k] || {})[x] || x; }) : ((LABELS[k] || {})[v] || v);
    });
    var now = new Date().toISOString();
    // Ten sam event_id przy ponownej próbie wysyłki – bez duplikatów w CRM i w reklamach.
    if (!state.pendingEventId) { state.pendingEventId = uuid(); save(); }
    return {
      event_id: state.pendingEventId,
      created_at: now,
      source: 'lp-pompy-ciepla-quiz',
      segment: a.situation,
      callback_priority: a.situation === 'awaria' ? 'pilny' : 'standard',
      qualification_status: qualification(),
      lead_score: sc.score,
      lead_grade: sc.grade,
      score_version: SCORE_VERSION,
      postcode: a.postcode || '',
      region: a.region || '',
      situation_preset: !!state.preset, // true = kampania o nowym domu, bez pytania o sytuację
      city: a.contact.city || '',
      service_zone: askPostcode() ? state.zone : 'nie_pytano',
      answers: readable,
      answers_raw: Object.assign({}, a, { contact: undefined }),
      contact: {
        name: a.contact.name,
        phone: normPhone(a.contact.phone),
        email: a.contact.email || ''
      },
      consents: {
        legal_basis_contact: 'art. 6 ust. 1 lit. b RODO',
        contact: { granted: !!form.elements.contact_phone.checked, text: CONTACT_CONSENT + ' Polityka prywatności: ' + (C.privacyUrl || '') },
        recorded_at: now, page: location.href
      },
      tracking: getTracking()
    };
  }

  function submit(form) {
    var btn = form.querySelector('[data-submit]');
    var ferr = form.querySelector('[data-form-err]');
    btn.disabled = true; btn.textContent = 'Wysyłam…'; ferr.textContent = '';
    var payload = buildPayload(form);

    // Podziękowanie i zdarzenia dopiero po potwierdzonym przyjęciu danych.
    var done = function () {
      var common = {
        event_id: payload.event_id,
        lead_grade: payload.lead_grade,
        lead_score: payload.lead_score,
        segment: payload.segment,
        callback_priority: payload.callback_priority,
        service_zone: payload.service_zone
      };
      if (payload.service_zone === 'in' || payload.service_zone === 'nie_pytano') {
        // Konwersja do reklam tylko dla adresów w zasięgu (albo dla każdego leada, gdy nie pytamy o kod).
        common.user_data = { phone_number: payload.contact.phone, email: payload.contact.email || undefined }; // enhanced conversions
        track('generate_lead', common);
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead', { content_category: payload.segment, lead_grade: payload.lead_grade }, { eventID: payload.event_id });
        }
      } else {
        // Strefa graniczna: czeka na potwierdzenie dojazdu przez doradcę, nie liczy się jako konwersja.
        track('lead_area_unconfirmed', common);
      }
      state.done = true;
      state.pendingEventId = null;
      // Po wysłaniu nie trzymamy telefonu i e-maila w pamięci przeglądarki.
      state.answers.contact = { name: payload.contact.name };
      save();
      render(true);
    };

    if (!C.leadEndpoint) {
      // Tryb demo (prototyp): lead w konsoli i w localStorage. W produkcji (z endpointem) brak trwałej kopii.
      if (window.console) console.info('[ND quiz] Tryb demo – brak leadEndpoint w config.js. Lead:', payload);
      demoBackup(payload);
      setTimeout(done, 400);
      return;
    }

    var ctype = C.leadContentType || 'application/json';
    fetch(C.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': ctype },
      body: JSON.stringify(payload),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      done();
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Spróbuj ponownie';
      ferr.innerHTML = 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: <a data-phone-loc="quiz_blad_wysylki" href="' + esc(C.phoneHref) + '">' + esc(C.phone) + '</a>.';
      track('lead_submit_error', { event_id: payload.event_id });
    });
  }
  function demoBackup(p) {
    try {
      var arr = JSON.parse(localStorage.getItem('nd_leads_demo') || '[]');
      arr.push(p);
      localStorage.setItem('nd_leads_demo', JSON.stringify(arr.slice(-5)));
    } catch (e) { /* */ }
  }

  /* ---------- API dla przycisków na stronie ---------- */
  window.NDQuiz = {
    start: function (situation) {
      if (state.done || state.outOfArea || state.borderNotice) state = fresh();
      // Ta sama ścieżka co obecna (np. przycisk „budowa” na stronie dla budujących): nie cofamy klienta
      // do pierwszego pytania i nie zmieniamy licznika kroków, tylko przewijamy do quizu.
      if (situation && state.answers.situation !== situation) {
        state.answers.situation = situation;
        state.preset = false;
        if (!state.started) { state.started = true; track('quiz_start', { segment: situation, entry: 'section_cta' }); }
        trackStep(stepById('situation'));
        state.stepId = activeSteps()[1].id;
      }
      save();
      render(true);
    }
  };

  render(false);
})();
