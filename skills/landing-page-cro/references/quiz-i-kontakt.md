# Quiz, ekran kontaktu, zgłoszenie i pomiar

Spis treści:
1. Dlaczego quiz i kiedy nie
2. Projekt pytań
3. Licznik, start i przełącznik ścieżki
4. Stan quizu: aktywne odpowiedzi
5. Ekran kontaktu: tabela reguł
6. Test par „odpowiedzi → zdanie”
7. Podziękowanie
8. Ocena leada: pilność ≠ kwalifikacja ≠ ocena
9. Zasięg
10. Zgłoszenie (payload) i wysyłka
11. Pomiar
12. Zgody i RODO
13. Plan testów A/B i KPI

---

## 1. Dlaczego quiz i kiedy nie

Formularz wieloetapowy zwykle wygrywa przy 5+ polach, ale dane są słabe (stare porównania, ankiety marketerów). Najczystszy eksperyment: wersja wieloetapowa +52,9%, ale **przeprojektowany formularz jednoetapowy też +40,3%**. Wniosek: główną dźwignią jest mniej tarcia i lepsza oferta, a nie sam format. Mierz osobno **odsetek rozpoczęć** (odpowiedź na 1. pytanie / sesje) i **ukończeń** (wysłane / rozpoczęte), plus odpad na każdym pytaniu (szukaj kroków z odpadem >15%).

Rola quizu: **zmierzyć i posortować leada** (segment, etap, pilność, zasięg) i dać doradcy kontekst do telefonu. Przekonywanie robią nagłówek i sekcje, nie pytania.

## 2. Projekt pytań

- Jedno pytanie na ekran, kafelki zamiast pól tekstowych, automatyczne przejście po kliknięciu, „Wstecz” bez utraty danych.
- Kafelki z krótką etykietą i ewentualnie dopiskiem drugiego rzędu. Różnica między odpowiedziami w pierwszych słowach.
- Zawsze odpowiedź „Nie wiem”, gdzie klient może nie wiedzieć (ocieplenie, rodzaj ogrzewania, metraż). Traktuj ją jako brak decyzji, nie jako „nie”.
- Pytania dla ścieżki w języku ścieżki. Przykład ścieżki „budowa” (6 kroków z kontaktem):
  1. Na jakim etapie jest Twoja budowa? (Mam projekt / Stan surowy otwarty / Stan surowy zamknięty / Instalacje lub wykończenie)
  2. Jaka powierzchnia domu będzie ogrzewana według projektu? (przedziały + Nie wiem)
  3. Jakie ogrzewanie planujesz? (Podłogówka / Grzejniki / Podłogówka i grzejniki / Nie wiem)
  4. Kiedy chcesz wybrać wykonawcę ogrzewania? (W najbliższym miesiącu / Za 2–3 miesiące / Później / Jeszcze nie wiem). Uwaga: to nie to samo co termin uruchomienia ogrzewania.
  5. Gdzie budujesz dom? (Wielkopolska / Inne), gdy kod pocztowy jest wyłączony
  6. Kontakt
- Pytania „dodatkowe” (PV, raty, cisza, budżet, pora kontaktu) domyślnie wyłączone; doradca pyta o nie w rozmowie. Włączaj je tylko jako test A/B długiej ścieżki.
- Pytanie o kod pocztowy jako 2. pytanie daje filtr zasięgu, ale dokłada tarcie. Przy porównaniu 1:1 ze starą stroną wyłącz je.
- Ścieżka pilna (awaria) najkrótsza: sytuacja, czym ogrzewasz, metraż, region, kontakt, z przyciskiem telefonu nad formularzem.

## 3. Licznik, start i przełącznik ścieżki

- Na górze karty: „Krok 1 z N · ok. 2 min”, dalej „Krok 2 z N”. N liczone dla aktualnej ścieżki. Przed wyborem sytuacji licz N dla ścieżki domyślnej.
- Strona dla jednego segmentu startuje od jego pytania (`startSituation` w konfiguracji ustawia `state.preset = true` i pomija krok „sytuacja”). Link „Chodzi o istniejący dom” wraca do wyboru sytuacji i wysyła zdarzenie `quiz_switch_existing_house`. W zgłoszeniu `situation_preset: true|false`.
- Linia zaufania renderowana pod kafelkami pierwszego kroku.
- Przyciski w sekcjach wywołują `NDQuiz.start(situation)`. Jeśli klient jest już na tej ścieżce, nie resetuj stanu, tylko przewiń:

```js
start: function (situation) {
  if (state.done || state.outOfArea || state.borderNotice) state = fresh();
  if (situation && state.answers.situation !== situation) {
    state.answers.situation = situation; state.preset = false;
    state.stepId = activeSteps()[1].id;
  }
  save(); render(true);
}
```

## 4. Stan quizu: aktywne odpowiedzi

Kroki mają warunki `when(answers)`. Po cofnięciu i zmianie ścieżki w `state.answers` zostają odpowiedzi z kroków, których już nie ma. **Wszystko, co klient widzi lub co trafia do zgłoszenia, licz z odpowiedzi aktywnych kroków:**

```js
function activeSteps() {
  return STEPS.filter(function (s) {
    return !(state.preset && s.id === 'situation') && (!s.when || s.when(state.answers));
  });
}
function activeAnswers() {
  var a = state.answers, out = {}, ids = activeSteps().map(function (s) { return s.id; });
  Object.keys(a).forEach(function (k) {
    if (k === 'situation' || k === 'contact' || k === 'postcode' || ids.indexOf(k) > -1) out[k] = a[k];
  });
  return out;
}
```

Używaj `activeAnswers()` w: nagłówku i zdaniu ekranu kontaktu, ocenie leada, podziękowaniu, payloadzie.

## 5. Ekran kontaktu: tabela reguł

Nagłówek według ścieżki:
- budowa: „{Doradca} oddzwoni w sprawie Twojej budowy”
- wymiana: „{Doradca} oddzwoni w sprawie wymiany pieca”
- awaria: „{Doradca} oddzwoni w sprawie awarii pieca”
- inne: „{Doradca} oddzwoni w sprawie Twojego domu”

Zdanie pod nagłówkiem: **uporządkowana lista reguł, pierwsza pasująca wygrywa, zawsze jeden komunikat.** Kolejność wierszy to decyzja biznesowa: bardziej szczegółowe i ważniejsze tematy wyżej (wykończenie przed podłogówką, ocieplenie przed grzejnikami).

```js
var CONTACT_RULES = [
  { when: a => a.situation === 'budowa' && a.buildStage === 'wykonczenie',
    line: () => 'Omówicie, co jest już gotowe i co trzeba jeszcze uzgodnić przed montażem pompy.' },
  { when: a => a.situation === 'budowa' && ['projekt','sso','ssz'].includes(a.buildStage) && ['podlogowka','oba'].includes(a.emitters),
    line: () => 'Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać.' },
  { when: a => a.situation === 'budowa' && a.buildStage === 'projekt',
    line: who => who + ' podpowie, które części projektu przydadzą się do wyceny. Nie musisz ich teraz wysyłać.' },
  { when: a => a.situation === 'budowa' && ['sso','ssz'].includes(a.buildStage),
    line: () => 'Omówicie, co przygotować pod pompę na kolejnym etapie budowy.' },
  { when: a => a.situation === 'modernizacja' && ['nieocieplony','czesciowo'].includes(a.insulation),
    line: () => 'Porozmawiacie o ociepleniu domu i o tym, co warto sprawdzić przed decyzją o wymianie pieca.' },
  { when: a => a.situation === 'modernizacja' && ['grzejniki','oba'].includes(a.emitters),
    line: who => who + ' wyjaśni, jak ocenimy, czy Twoje obecne grzejniki nadają się do pracy z pompą ciepła.' },
  { when: a => a.situation === 'awaria',
    line: () => 'Omówicie, co można zrobić po awarii i jaki termin wymiany wchodzi w grę.' }
];
function contactLine(a) {
  for (var i = 0; i < CONTACT_RULES.length; i++) if (CONTACT_RULES[i].when(a)) return CONTACT_RULES[i].line(advisor());
  return advisor() + ' omówi z Tobą kolejne kroki i powie, czego potrzebujemy do wyceny.';
}
```

(W produkcji pisz w ES5, jeśli strona ma działać w starszych przeglądarkach; wyżej skrót dla czytelności.)

Zasady pisania zdań:
- Opisuje temat rozmowy, nie streszcza odpowiedzi. Metraż i termin zostaw doradcy do rozmowy.
- Bez obietnicy terminu przy awarii.
- Bez powtórzeń w jednym zdaniu („sprawdzimy, czy się sprawdzą” → „ocenimy, czy nadają się”).
- „Nie musisz teraz wysyłać” odpowiada na realną obawę („muszę mieć gotowy projekt?”).

Dokument dla doradcy (`docs/kontakt-zdania.md`): pytanie „Czy to faktycznie omówisz podczas pierwszego telefonu?”, zasada z 2–3 przykładami, tabela „Klient zaznaczył | Nagłówek | Zdanie | OK?” w kolejności reguł, w wierszach ogólnych dopisek „(pozostałe odpowiedzi o ogrzewaniu: grzejniki, nie wiem)” zamiast „bez podłogówki”. Na dole: gdzie to jest w kodzie i że przy zmianie zdania trzeba zaktualizować tabelę.

## 6. Test par „odpowiedzi → zdanie”

Test Playwright w repo (`tests/kontakt-zdania.test.js`), uruchamiany jedną komendą, kończy się kodem 1 przy błędzie. Każdy przypadek to lista kliknięć (wartości `data-value` kafelków, `SW` = przełącznik ścieżki, `BACK` = wstecz) i oczekiwany nagłówek oraz zdanie. Przypadki obowiązkowe:
- każdy wiersz tabeli co najmniej raz;
- kombinacje, w których pasują dwa wiersze (sprawdza kolejność): wykończenie + podłogówka, częściowo ocieplony + grzejniki;
- „Nie wiem” na każdym etapie;
- odpowiedzi łączone („podłogówka i grzejniki”);
- budowa → wstecz → przełącznik → awaria: nagłówek o awarii, payload bez pól budowy;
- zmiana etapu po cofnięciu.

## 7. Podziękowanie

Zależne od ścieżki i etapu: „Co omówimy” i „Co dalej”. Bez obietnic, których firma nie spełni. Pokazywane dopiero po potwierdzonym przyjęciu zgłoszenia.

## 8. Ocena leada: pilność ≠ kwalifikacja ≠ ocena

Trzy niezależne pola:

| Pole | Wartości | Znaczenie |
|---|---|---|
| `callback_priority` | `pilny` / `standard` | jak szybko oddzwonić (awaria = pilny) |
| `qualification_status` | `wstepnie_kwalifikowany` / `do_potwierdzenia_dojazdu` | czy adres w zasięgu; ostateczne „kwalifikowany” nadaje doradca |
| `lead_score`, `lead_grade` | liczba, A/B/C | dopasowanie do oferty |

Błąd, który popełniliśmy w wersji 1: sama awaria dawała ocenę A, nawet z adresu 300 km od firmy. Awaria podnosi pilność, nie kwalifikację. Przykładowe wagi (wersja 2): awaria +30; budowa z podanym etapem +20; wybór wykonawcy w najbliższym miesiącu +40, za 2–3 mies. +20, „nie wiem” −10; wymiana z terminem do 6 mies. +30; węgiel/gaz/olej/pellet +20; ocieplony +10, nieocieplony −10. A ≥ 50, B 25–49, C < 25. Kalibracja po ok. 100 rozmowach. Każda zmiana wag podbija `score_version`.

## 9. Zasięg

Filtr po kodzie pocztowym (2–3 pierwsze cyfry) to przybliżenie: uzgodnij listę z ekipą (pełne kody albo miejscowości). Trzy strefy: w zasięgu (normalnie), graniczna (przed telefonem komunikat „Najpierw potwierdzimy, czy dojeżdżamy pod ten adres”, pole miejscowości, zdarzenie bez konwersji w reklamach), poza zasięgiem (ekran wyjścia przed prośbą o telefon). Bez filtra: kafelek regionu, który niczego nie blokuje, a zasięg komunikuje strona („do ok. 150 km od Poznania”, mapa w finale).

## 10. Zgłoszenie (payload) i wysyłka

```json
{
  "event_id": "uuid, ten sam przy ponownej próbie",
  "segment": "budowa",
  "situation_preset": true,
  "callback_priority": "standard",
  "qualification_status": "do_potwierdzenia_dojazdu",
  "lead_score": 60, "lead_grade": "A", "score_version": 2,
  "region": "Wielkopolska",
  "answers": { "buildStage": "Mam projekt", "area": "150–200 m²", "...": "..." },
  "answers_raw": { "...": "..." },
  "contact": { "name": "Jan", "phone": "+48600123456", "email": "" },
  "consents": { "legal_basis_contact": "art. 6 ust. 1 lit. b RODO",
    "contact": { "granted": true, "text": "Zgadzam się na kontakt telefoniczny i mailowy. Polityka prywatności: …" },
    "recorded_at": "ISO", "page": "URL" },
  "tracking": { "utm_source": "…", "gclid": "…", "gbraid": "…", "wbraid": "…", "fbclid": "…", "fbp": "…", "fbc": "…", "landing_url": "…", "referrer": "…" }
}
```

- `POST` JSON na `leadEndpoint` z konfiguracji (webhook, CRM). Endpoint deduplikuje po `event_id`.
- Podziękowanie i `generate_lead` **dopiero po odpowiedzi 2xx**. Przy błędzie: komunikat, ponowienie z tym samym `event_id`, telefon jako alternatywa, zdarzenie `lead_submit_error`.
- Pusty endpoint = tryb demo (ostatnie zgłoszenia w `localStorage` do testów). W produkcji bez trwałej kopii danych kontaktowych w przeglądarce.

## 11. Pomiar

| Zdarzenie | Kiedy |
|---|---|
| `quiz_start` | pierwsza odpowiedź (`segment`, `entry`) |
| `quiz_step` | każda odpowiedź (`step_id`, `step_index`, `step_answer`) |
| `quiz_switch_existing_house` | przełącznik ścieżki |
| `generate_lead` | zgłoszenie w zasięgu przyjęte przez endpoint; konwersja do reklam z `user_data` (enhanced conversions) |
| `lead_area_unconfirmed` | strefa graniczna, bez konwersji |
| `lead_submit_error` | błąd wysyłki |
| `phone_click` | każdy link `tel:` na stronie i w quizie (`link_location`, `quiz_step`) |

Google Ads: konwersja na `generate_lead`, etapy z CRM (kwalifikowany, wycena, umowa) importowane po `gclid`. Po 30–50 konwersjach kwalifikowanych strategia na konwersje. Meta: `Lead` z `eventID` w pikselu i ten sam `event_id` przez Conversions API. Telefon: klik to nie rozmowa; wynik rozmowy zapisuje doradca w CRM.

## 12. Zgody i RODO

- Kontakt w odpowiedzi na prośbę klienta: art. 6 ust. 1 lit. b RODO. Jedna zgoda na kontakt telefoniczny i mailowy, widoczna, niezaznaczona, wymagana, z linkiem do polityki prywatności.
- Marketing (telefon, SMS, e-mail) wymaga osobnych zgód z Prawa komunikacji elektronicznej (art. 398), osobno na każdy kanał. Nie zbieraj ich, jeśli nie są potrzebne.
- Zapisuj treść zgody, datę i stronę. Przekazywanie zahashowanych danych do Google i Meta opisz w polityce prywatności i daj do przeglądu prawnikowi.

## 13. Plan testów A/B i KPI

Jeden test naraz, ok. 100 konwersji na wersję albo 3–4 tygodnie. Kandydaci, w kolejności z projektu:
1. Start od pytania segmentu vs od „Od czego zaczynamy?”.
2. Kod pocztowy (filtr) vs region bez filtra; mierz CPQL, nie CPL.
3. Cena w FAQ / przykład z kwotą vs bez cen.
4. Długa ścieżka z pytaniami dodatkowymi vs krótka.
5. Weryfikacja SMS vs bez (jakość vs liczba leadów).

KPI: CVR strony (wysłane / sesje), start rate, completion rate z lejkiem po krokach, % zgłoszeń w zasięgu, CPL i CPQL, lead → wycena → umowa z CRM, czas do pierwszego kontaktu.
