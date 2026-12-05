# Niezależny Dom – landing page pompy ciepła z quizem

Landing page dla ruchu z **Google Ads** i **Meta Ads** (pompy ciepła Daikin, Poznań i do 150 km).
Zamiast klasycznego formularza jest **quiz kwalifikujący**: sortuje leady według segmentu, pilności, typu domu i zasięgu.

Strona jest w pełni statyczna (HTML + CSS + JS, bez kroku budowania). Można ją wrzucić na dowolny hosting (Vercel, Netlify, serwer z WordPressem jako podkatalog, GitHub Pages).

```
index.html              – treść strony (sekcje 1–11)
assets/css/styles.css   – style (paleta i fonty wg identyfikacji niezaleznydom.pl)
assets/js/config.js     – KONFIGURACJA: telefon, endpoint leadów, warianty nagłówka, zasięg
assets/js/quiz.js       – quiz: pytania, filtr zasięgu, ocena leada, wysyłka, zdarzenia
assets/js/main.js       – warianty nagłówka, CTA, przyklejony pasek na telefonie
assets/img/             – ilustracje zastępcze (do podmiany na zdjęcia)
```

Podgląd lokalny:

```bash
python3 -m http.server 8000
```

## Struktura strony

Zgodna z briefem (sekcja 12) i researchem. Wszystko wzmacnia jedną z dwóch przewag: **jakość obsługi widoczną w opiniach** albo **Igora jako gwaranta** trudnych przypadków.

| # | Sekcja | Po co |
|---|---|---|
| 1 | Hero + pierwsze pytanie quizu | Obietnica spokoju, dowód (4,9★/142, 1000+, 12 lat, od 2019), wejście w quiz bez przewijania (także na telefonie) |
| 2 | Awaria / wymiana / budowa | Szybki wybór ścieżki; awaria = telefon na pierwszym planie |
| 3 | Jak dobieramy | OZC, warianty, odradzamy przewymiarowanie; 3–6 tys. zł; opinia „nie kupił, a polecił” |
| 4 | Lęki → odpowiedzi → dowody | Rdzeń treści z briefu (sekcja 6) |
| 5 | Opinie | Historia z Wigilii, ludzie z imienia |
| 6 | Po montażu | Serwis Daikin, magazyn części, 24 h z zastrzeżeniem obszaru |
| 7 | Igor Kotwicki | Key visual: portret, limonkowy okrąg, ciemna karta z cytatem |
| 8 | Dotacje i finansowanie | Kwoty zawsze jako „do X przy spełnieniu warunków”, programy rozdzielone |
| 9 | Proces | 6 kroków, bez obiecywania terminów spoza listy liczb |
| 10 | FAQ | Mróz, grzejniki, hałas, przyłącze, dotacje, gaz (ETS2 jako prognoza), R32, „inne marki – nie” |
| 11 | Końcowe CTA + mapa zasięgu | Domknięcie i filtr lokalności |

Strona nie ma menu (jeden cel), ma **jeden numer telefonu** i `noindex`, żeby nie konkurowała w SEO z `/pompy-ciepla/`.

## Quiz

| Krok | Awaria (wymiana zepsutego pieca) | Wymiana pieca | Budowa |
|---|---|---|---|
| Sytuacja | ✓ | ✓ | ✓ |
| Kod pocztowy (filtr zasięgu) | ✓ | ✓ | ✓ |
| Czym ogrzewasz dziś | ✓ | ✓ | – |
| Etap budowy | – | – | ✓ |
| Metraż | ✓ | ✓ | ✓ |
| Ocieplenie | – | ✓ | – |
| Grzejniki / podłogówka | – | ✓ | ✓ |
| Termin | – | ✓ | ✓ |
| Co jeszcze ważne (PV, raty, cisza) | – | tylko gdy `quiz.askExtras: true` | tylko gdy `quiz.askExtras: true` |
| Kontakt | ✓ (najpierw przycisk „Zadzwoń teraz”) | ✓ | ✓ |
| **Razem** | **5** | **8** | **7** |

Pierwsze pytanie: **„W jakiej sytuacji szukasz pompy ciepła?”** z zapowiedzią, co się stanie po wypełnieniu („doradca oddzwoni, żeby ustalić, co trzeba sprawdzić w Twoim domu do wyceny”), i krótkim dowodem zaufania (`trustLine` w configu, link do wizytówki z `googleReviewsUrl`). Licznik pokazuje łączną liczbę kroków dopiero po wyborze sytuacji.

Świadome decyzje:
- **Bez cen i bez mocy „z metrażu”.** Brief: cen na stronie nie ma, a podawanie kW z metrażu przeczyłoby przekazowi „dobór z obliczeń”. Wynik quizu to wnioski i następne kroki.
- **Kafelek awarii nazywa usługę:** „Chcę wymienić zepsuty piec na pompę ciepła”, żeby nie zgłaszały się osoby szukające naprawy kotła.
- **Pytanie o dodatki (PV, raty, cisza) jest domyślnie wyłączone.** Doradca porusza te tematy w rozmowie. Włącz je (`quiz.askExtras`) do testu A/B długiej ścieżki.
- **Telefon z wyjaśnieniem, e-mail opcjonalny, zgody marketingowe osobno dla kanałów.** Podstawą kontaktu jest art. 6 ust. 1 lit. b RODO, zgody są z art. 398 PKE.
- **Jedno przejście na pytanie:** szybkie podwójne kliknięcie nie pomija kroku. Wysłanie formularza wymaga sprawdzonego kodu pocztowego.

### Zasięg (`serviceArea` w `config.js`)

Dopasowanie po początku kodu pocztowego (2 lub 3 cyfry):

| Strefa | Przykłady | Co się dzieje |
|---|---|---|
| `in` | 60–64 (Wielkopolska), Bydgoszcz, Inowrocław, Wałcz, Złotów, Głogów, Międzyrzecz… | Normalna ścieżka, konwersja `generate_lead` |
| `border` | Toruń, Zielona Góra, Gorzów, Lubin, Oleśnica, Sieradz… | Przed telefonem ekran **„Najpierw potwierdzimy, czy dojeżdżamy pod ten adres”**, dodatkowe pole „Miejscowość”, zdarzenie `lead_area_unconfirmed` **bez konwersji w reklamach** |
| poza listami | np. Kołobrzeg (78-100), Warszawa | Ekran „poza zasięgiem”, bez prośby o telefon |

⚠️ Listy to przybliżenie odległości. Trzeba je uzgodnić z ekipą montażową, najlepiej jako pełne kody lub listę miejscowości.

### Pilność ≠ kwalifikacja

Każde zgłoszenie ma trzy niezależne pola:

| Pole | Wartości | Znaczenie |
|---|---|---|
| `callback_priority` | `pilny` / `standard` | Jak szybko oddzwonić. Pilny = awaria |
| `qualification_status` | `wstepnie_kwalifikowany` / `do_potwierdzenia_dojazdu` | Czy adres jest w zasięgu. Ostateczne „kwalifikowany” nadaje doradca po rozmowie |
| `lead_score`, `lead_grade` | liczba, A/B/C | Dopasowanie do oferty (do kalibracji po ok. 100 rozmowach) |

Punktacja: awaria +50 (pilna wymiana = termin i intencja wymiany na pompę); termin do 6 mies. +30, w ciągu roku +10, „zbieram informacje” −10; wymiana węgla, gazu, pelletu lub oleju +20; budowa +20 (projekt/SSO) lub +10; ocieplony +10, nieocieplony −10; PV/magazyn +10; dotacja +5. **A ≥ 50, B 25–49, C < 25.** Awaria nie daje już automatycznie oceny A, a adres spoza zasięgu nigdy nie trafia do formularza.

### Wysyłka leadów

Ustaw `leadEndpoint` w `config.js` (webhook Make/Zapier, CRM, własne API). Quiz wysyła `POST` z JSON:

```json
{
  "event_id": "uuid (ten sam przy ponownej próbie wysyłki)",
  "segment": "modernizacja",
  "callback_priority": "standard",
  "qualification_status": "wstepnie_kwalifikowany",
  "lead_score": 60, "lead_grade": "A",
  "postcode": "62-020", "city": "", "service_zone": "in",
  "answers": { "situation": "Chcę wymienić stary piec", "heating": "Węgiel lub drewno", "...": "..." },
  "answers_raw": { "...": "..." },
  "contact": { "name": "Jan", "phone": "+48600123456", "email": "", "preferred_time": "obojetnie" },
  "consents": { "legal_basis_contact": "art. 6 ust. 1 lit. b RODO", "marketing": { "mkt_phone": { "granted": false, "text": "..." } }, "recorded_at": "...", "page": "..." },
  "tracking": { "utm_source": "...", "gclid": "...", "gbraid": "...", "wbraid": "...", "fbclid": "...", "fbp": "...", "fbc": "...", "variant": "default", "landing_url": "...", "referrer": "..." }
}
```

- **Podziękowanie i zdarzenia pojawiają się dopiero po potwierdzonym przyjęciu danych** (odpowiedź 2xx). Przy błędzie klient może ponowić wysyłkę (z tym samym `event_id`, więc bez duplikatu) albo zadzwonić. Wtedy wysyłane jest zdarzenie `lead_submit_error`.
- **Brak trwałej kopii danych kontaktowych w przeglądarce.** Po wysłaniu telefon i e-mail są usuwane z pamięci sesji. Tylko w trybie demo (pusty `leadEndpoint`) ostatnie 5 zgłoszeń trafia do `localStorage` (`nd_leads_demo`) na potrzeby testów.
- Endpoint powinien tworzyć **jeden rekord na `event_id`** (deduplikacja po stronie CRM).

### Pomiar (GTM)

Wklej kontener GTM w `<head>` (miejsce jest oznaczone komentarzem). Zdarzenia w `dataLayer`:

| Zdarzenie | Kiedy | Parametry |
|---|---|---|
| `quiz_start` | pierwsza odpowiedź | `segment` |
| `quiz_step` | każda odpowiedź | `step_id`, `step_index`, `step_answer` |
| `quiz_border_area` | kod w strefie granicznej | `postcode_prefix` |
| `quiz_out_of_area` | kod poza zasięgiem | `postcode_prefix` |
| `generate_lead` | **lead w zasięgu przyjęty przez endpoint** – konwersja do reklam | `event_id`, `lead_grade`, `lead_score`, `segment`, `callback_priority`, `service_zone`, `user_data` |
| `lead_area_unconfirmed` | lead ze strefy granicznej – **nie** konwersja | jak wyżej, bez `user_data` |
| `lead_submit_error` | błąd wysyłki | `event_id` |
| `phone_click` | klik w **dowolny** link `tel:`, także w quizie | `link_location`, `quiz_step`, `variant` |

- **Google Ads:** konwersja na `generate_lead` z enhanced conversions (`user_data`). Konwersję „lead kwalifikowany” (potwierdzony dojazd i potrzeba doboru) oraz dalsze etapy (audyt, umowa) importuj z CRM przez Data Manager, kluczem jest `gclid`. Leady ze strefy granicznej trafiają do reklam dopiero po potwierdzeniu przez doradcę. Po 30–50 konwersjach kwalifikowanych zmień strategię stawek na optymalizację konwersji.
- **Meta:** `fbq('track','Lead', …, {eventID})` tylko dla leadów w zasięgu. Ten sam `event_id` wysyłaj z serwera przez Conversions API (deduplikacja).
- **Telefony:** `phone_click` to tylko kliknięcie. Wynik rozmowy (odebrana, kwalifikowana) rejestruj w CRM, np. przez numer śledzący lub notatkę doradcy. Przy awarii telefon jest pełnoprawnym kanałem pozyskania.

## Warianty nagłówka (message match)

Jeden szablon, nagłówek dopasowany do reklamy lub słowa kluczowego:

| URL | Wariant |
|---|---|
| `?v=awaria` lub `utm_term` z „awaria/zepsuty/padł” | „Piec padł? Wymiana na pompę ciepła od 9 dni.” |
| `?v=modernizacja` lub „piec/wymiana/kocioł/gaz” | „Wymiana pieca na pompę ciepła. Także w starszym domu z grzejnikami.” |
| `?v=budowa` lub „budowa/nowy dom” | „Pompa ciepła do nowego domu, dobrana z projektu…” |
| `?v=daikin` lub „daikin/altherma” | „Pompy ciepła Daikin Altherma z montażem i serwisem.” |

Teksty są w `config.js` → `variants`. Research zaleca osobne adresy dla Google-Daikin, Google-montaż i Meta (czysty pomiar, osobny wynik „landing page experience”). Ten sam plik można wystawić pod kilkoma ścieżkami albo używać parametru `?v=` w końcowym URL reklamy.

## Czerwone linie z briefu (sprawdzone w treści)

- Brak cen, promocji i sztucznej presji czasu.
- Liczby wyłącznie z sekcji 7 briefu: 1000+, 4,9★/142, 12 lat, 24 h, od 2019, 9 dni, 3–6 tys. zł, 240+ B2B, 18 wspólnot, 16 pomp. Do tego 20+ lat doświadczenia Igora (sekcja 2), 70°C (sekcja 3) i kwoty dotacji z zastrzeżeniem.
- 24 h serwisu zawsze z dopiskiem o obszarze serwisowym.
- Gaz: „ostatnio potaniał”, a wzrost kosztów tylko jako prognoza związana z ETS2, bez dat i kwot.
- Dotacje jako „do X tys. zł przy spełnieniu warunków”, bez mieszania programów i bez dat naboru.
- Nie komunikujemy samego montażu, sprzętu klienta ani innych marek. FAQ mówi wprost, że tego nie robimy.

## ⚠️ Do potwierdzenia przed publikacją

1. **Status Daikin.** Brief mówi „Autoryzowany Serwis Daikin”, a lokalizator Daikin opisuje firmę jako „Certyfikowany instalator oraz dystrybutor produktów Daikin”. Użyjcie brzmienia, które macie na piśmie (zasady Google Ads dot. wprowadzania w błąd). **Zmienia się je w jednym miejscu:** `daikinStatus` w `config.js` (pasek górny, hero, sekcje lęków, opieki i procesu). W sekcji „Po montażu” jest link do wpisu firmy w lokalizatorze (`daikinLocatorUrl`).
2. **Adres salonu:** Dąbrowskiego 529A czy Unruga 42 (KRS) → `config.js` + `index.html`.
3. **NIP / KRS** → `config.js` (wymagane przez Google: jasna informacja, kto prowadzi stronę).
4. **Obszar serwisu 24 h** – dokładne brzmienie (przypis w sekcji 6). Strona obiecuje, że czas reakcji dla adresu potwierdzamy przy wycenie, więc doradca musi to robić.
5. **Czas oddzwonienia** → `contactPromise` w `config.js` (jedyna negatywna opinia dotyczyła czekania na ofertę). Do tego imię osoby obsługującej leady (`advisorName`).
6. **Cytat w karcie Igora.** To puenta marki z briefu, przypisana Igorowi. Potrzebna jego akceptacja.
7. **Opinie** – dodać imiona autorów (za zgodą) i link do wizytówki (`googleReviewsUrl`).
8. **Zdjęcia** (główny blocker kreatywny):
   - `assets/img/hero-house.svg` → zdjęcie realnej realizacji (dom + jednostka Daikin), podmiana w `styles.css` (`.hero__bg`).
   - `assets/img/igor-placeholder.svg` → portret Igora (`index.html`, sekcja 7).
   - Opcjonalnie zdjęcie zespołu w sekcji 7.
9. **Logo** – w pasku górnym jest tymczasowy znak tekstowy. Podmienić na oficjalne SVG.
10. **Stan naborów dotacji** (Czyste Powietrze, Moje Ciepło, PME2) w dniu publikacji.
11. **Polityka prywatności** – adres (`privacyUrl`) i opis przekazywania zahashowanych danych do Google/Meta. Warto dać do przeglądu prawnikowi.
12. **Filtr zasięgu** – listy prefiksów kodów to przybliżenie. Do uzgodnienia z ekipą (pełne kody lub miejscowości).
13. **Linia zaufania przy quizie** (`trustLine`) – sprawdzić liczby opinii w dniu publikacji.

## Testy A/B na start

1. **Google:** dopasowanie nagłówka do intencji reklamy (warianty `?v=`).
2. **Meta:** dowód obsługi przy pierwszym pytaniu (`trustLine`) vs bez niego.
3. Długa ścieżka (`quiz.askExtras: true`) vs krótka. Mierzyć CPQL i to, czy doradca ma dość informacji przed telefonem.
4. Pierwsze pytanie: „sytuacja” vs „kod pocztowy”.
5. Weryfikacja SMS włączona vs wyłączona.

## Jak ocenić skuteczność

**Główna miara: koszt kwalifikowanego leada (CPQL)** dla każdego kanału = wydatki reklamowe ÷ liczba **unikalnych** kontaktów, z którymi doradca potwierdził możliwość dojazdu oraz potrzebę doboru i wyceny. Liczą się kontakty z formularza **i z telefonu**. Osobę, która skorzystała z obu, liczymy raz.

Pomocnicze wskaźniki, które pokazują, *gdzie* zmiana zadziałała: start rate (sesje z odpowiedzią na pytanie 1), odpad na każdym kroku (`quiz_step`), odsetek wysłanych formularzy, udział strefy granicznej i spoza zasięgu, kliknięcia w telefon, czas do pierwszego kontaktu (pilne < 15 min). O tym, czy strona realizuje cel biznesowy, decydują wyniki rozmów i CPQL.
