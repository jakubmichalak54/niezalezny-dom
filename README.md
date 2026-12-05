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

| Krok | Awaria | Wymiana pieca | Budowa |
|---|---|---|---|
| Sytuacja | ✓ | ✓ | ✓ |
| Kod pocztowy (filtr zasięgu) | ✓ | ✓ | ✓ |
| Czym ogrzewasz dziś | ✓ | ✓ | – |
| Etap budowy | – | – | ✓ |
| Metraż | ✓ | ✓ | ✓ |
| Ocieplenie | – | ✓ | – |
| Grzejniki / podłogówka | – | ✓ | ✓ |
| Termin | – | ✓ | ✓ |
| Co jeszcze ważne (wielokrotny wybór) | – | ✓ | ✓ |
| Kontakt | ✓ (z przyciskiem „Zadzwoń teraz”) | ✓ | ✓ |

Świadome decyzje:
- **Bez cen i bez mocy „z metrażu”.** Brief: cen na stronie nie ma. Podawanie kW z metrażu przeczyłoby głównemu przekazowi („dobór z obliczeń”). Wynik quizu pokazuje więc wnioski: grzejniki → Altherma 3 H HT, słabe ocieplenie → uczciwa uwaga, właściwy program dotacji, następne kroki.
- **Kod pocztowy jako krok 2.** Kody `60–64` są w zasięgu. Kody graniczne (`56, 65–67, 77, 78, 85–89, 98`) przyjmujemy z flagą `service_zone: border`. Pozostałe dostają uprzejmy ekran „poza zasięgiem” i nie są liczone jako konwersja. Listy są w `config.js`.
- **Telefon z wyjaśnieniem, e-mail opcjonalny.** Podstawą kontaktu jest art. 6 ust. 1 lit. b RODO. Zgody marketingowe są osobne dla każdego kanału (art. 398 PKE), domyślnie odznaczone, a ich treść i data trafiają do payloadu.
- Postęp quizu zapisuje się w `sessionStorage`, więc odświeżenie strony nie gubi odpowiedzi.

### Ocena leada (`lead_score`, `lead_grade`)

Awaria = zawsze A. Pozostałe: termin do 6 mies. +30, w ciągu roku +10, „zbieram informacje” −10; wymiana węgla, gazu, pelletu lub oleju +20; budowa +20 (projekt/SSO) lub +10; ocieplony +10, nieocieplony −10; PV/magazyn +10; dotacja +5; strefa graniczna −10.
**A ≥ 50, B 25–49, C < 25.** Progi trzeba skalibrować po ok. 100 leadach (funkcja `score()` w `quiz.js`).

### Wysyłka leadów

Ustaw `leadEndpoint` w `config.js` (webhook Make/Zapier, CRM, własne API). Quiz wysyła `POST` z JSON:

```json
{
  "event_id": "uuid",
  "segment": "modernizacja",
  "lead_score": 65, "lead_grade": "A",
  "postcode": "62-020", "service_zone": "in",
  "answers": { "situation": "Chcę wymienić stary piec", "heating": "Węgiel lub drewno", "...": "..." },
  "answers_raw": { "...": "..." },
  "contact": { "name": "Jan", "phone": "+48600123456", "email": "", "preferred_time": "obojetnie" },
  "consents": { "legal_basis_contact": "art. 6 ust. 1 lit. b RODO", "marketing": { "mkt_phone": { "granted": false, "text": "..." } }, "recorded_at": "...", "page": "..." },
  "tracking": { "utm_source": "...", "gclid": "...", "gbraid": "...", "wbraid": "...", "fbclid": "...", "fbp": "...", "fbc": "...", "variant": "default", "landing_url": "...", "referrer": "..." }
}
```

Bez endpointu strona działa w **trybie demo**: lead trafia do konsoli i do `localStorage` (`nd_leads_backup`). Kopia zapasowa ostatnich 20 leadów jest zapisywana zawsze. Gdy wysyłka się nie uda, użytkownik widzi numer telefonu.

### Pomiar (GTM)

Wklej kontener GTM w `<head>` (miejsce jest oznaczone komentarzem). Zdarzenia w `dataLayer`:

| Zdarzenie | Parametry |
|---|---|
| `quiz_start` | `segment` |
| `quiz_step` | `step_id`, `step_index`, `step_answer` |
| `quiz_out_of_area` | `postcode_prefix` |
| `generate_lead` | `event_id`, `lead_grade`, `lead_score`, `segment`, `service_zone`, `user_data.phone_number`, `user_data.email` |
| `phone_click` | `link_location` |

- **Google Ads:** konwersja na `generate_lead` z enhanced conversions (`user_data`). Etapy z CRM (lead kwalifikowany → audyt → umowa) importuj przez Data Manager, kluczem jest `gclid` z payloadu. Po 30–50 konwersjach kwalifikowanych zmień strategię z Maksymalizacji kliknięć na optymalizację konwersji.
- **Meta:** jeśli na stronie jest Pixel, quiz wywołuje `fbq('track','Lead', …, {eventID})`. Ten sam `event_id` wysyłaj z serwera przez Conversions API (deduplikacja). `fbp` i `fbc` są w payloadzie.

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

1. **Status Daikin.** Brief mówi „Autoryzowany Serwis Daikin”, a lokalizator Daikin opisuje firmę jako „Certyfikowany instalator oraz dystrybutor produktów Daikin”. Użyjcie brzmienia, które macie na piśmie (zasady Google Ads dot. wprowadzania w błąd). Fraza występuje w hero, pasku górnym, sekcjach 2, 4, 6, 9 i w `config.js`.
2. **Adres salonu:** Dąbrowskiego 529A czy Unruga 42 (KRS) → `config.js` + `index.html`.
3. **NIP / KRS** → `config.js` (wymagane przez Google: jasna informacja, kto prowadzi stronę).
4. **Obszar serwisu 24 h** – dokładne brzmienie (przypis w sekcji 6).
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
12. **Filtr zasięgu** – listy kodów to przybliżenie. Docelowo tabela kodów 3-cyfrowych lub odległość drogowa.

## Testy A/B na start (z researchu)

1. Quiz w hero vs quiz pod sekcją dowodu (Google).
2. Pierwsze pytanie: „sytuacja” vs „kod pocztowy”.
3. Podsumowanie przed kontaktem vs dopiero po wysłaniu.
4. Nagłówek: spokój/opieka vs dobór z obliczeń.
5. Weryfikacja SMS włączona vs wyłączona (mierzyć koszt leada kwalifikowanego).

KPI: CVR (ukończone quizy / sesje), start rate, completion rate z odpadem na każdym pytaniu, % leadów w zasięgu (cel > 90% w Google), CPL i CPQL, czas do pierwszego kontaktu (A < 15 min).
