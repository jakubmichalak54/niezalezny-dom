# Niezależny Dom – landing page pompy ciepła z quizem

Landing page dla ruchu z **Google Ads** i **Meta Ads** (pompy ciepła Daikin, Poznań i do 150 km).
Zamiast klasycznego formularza jest **quiz kwalifikujący**: sortuje leady według segmentu, etapu, typu domu i zasięgu.

**Główny odbiorca: osoba, która buduje dom** (decyzja po raporcie „Pompy ciepła do nowych domów”). **Strona ma jedną wersję: dla budujących.** Nie ma już wariantów wejścia (`?v=`) ani osobnych nagłówków dla wymiany pieca, awarii i Daikin. Quiz zaczyna od etapu budowy. Osoby z istniejącym domem przechodzą linkiem „Chodzi o istniejący dom” do wyboru sytuacji i mają tam pełne ścieżki wymiany pieca i awarii.

> Uwaga: brief firmy dawał budowie priorytet średni/niski. Ta wersja świadomie go odwraca. Jeśli firma chce wrócić do modernizacji jako głównego segmentu, trzeba zmienić nagłówek w `index.html` i `quiz.startSituation` w `config.js` (pusty = start od „Od czego zaczynamy?”). Dawne warianty są w historii gita.

Strona jest w pełni statyczna (HTML + CSS + JS, bez kroku budowania). Można ją wrzucić na dowolny hosting (Vercel, Netlify, serwer z WordPressem jako podkatalog, GitHub Pages).

```
index.html              – treść strony (sekcje 1–6)
assets/css/styles.css   – style (paleta i fonty wg identyfikacji niezaleznydom.pl)
assets/js/config.js     – KONFIGURACJA: telefon, endpoint leadów, start quizu, zasięg
assets/js/quiz.js       – quiz: pytania, filtr zasięgu, ocena leada, wysyłka, zdarzenia
assets/js/main.js       – dane z configu, pomiar telefonu, przyklejony pasek na telefonie
assets/img/             – ilustracje zastępcze (do podmiany na zdjęcia)
```

Podgląd lokalny:

```bash
python3 -m http.server 8000
```

## Struktura strony

Kolejność sekcji (12.12.2026): obietnica z nagłówka → dowód (Tarnowo) → czego się spodziewać → kto montuje i serwisuje → pytania budującego → kontakt. Sąsiednie sekcje mają różne tło.

| # | Sekcja | Po co |
|---|---|---|
| 1 | Hero + pierwsze pytanie quizu | „Jakiej mocy pompy ciepła potrzebuje Twój dom? / Policzymy to i pokażemy dlaczego.” Pod nim **„Moc dobieramy z projektu, nie z samego metrażu.”** (18 px, pogrubione) i „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.” (16 px). Pytanie duże i białe (`text-wrap: balance`), zielona odpowiedź osobnym blokiem ok. 85% wielkości pytania. Obok (na telefonie pod pytaniem) karta „Dlaczego 4 kW do domu 140 m²?” z linkiem do sekcji z przykładem. **Na telefonie:** nagłówek → dwie linie → pierwsze pytanie → karta. Quiz ma pełną szerokość na każdym kroku. Na 360×640 widać pytanie i wszystkie cztery odpowiedzi |
| 2 | Przykład doboru: Tarnowo Podgórne (`#realizacja`) | Etykieta „**Przykład doboru** · Tarnowo Podgórne” (pierwsza część ciemna, miejscowość szara, bez podkreślenia). Nagłówek „Dlaczego w tym domu zaproponowaliśmy pompę 4 kW?”: „w tym domu”, żeby właściciel np. 300 m² czytał historię konkretnej decyzji, a nie poradę dla domów 140 m². Pod nim: „Dom miał 140 m², podłogówkę i dogrzewany garaż. O wyborze pompy zdecydowało to, ile ciepła potrzebował budynek, a nie sam metraż.” Ten sam tekst na telefonie i desktopie. Bezpośrednio pod hero, kontynuacja „pokażemy dlaczego”: kto ominie quiz, od razu widzi dowód obietnicy z nagłówka. Dwie kolumny: „Co sprawdziliśmy w projekcie” (budynek, ogrzewanie, garaż, ciepła woda) i „Jak uzasadniliśmy wybór modelu”, potem pytanie inwestorów „czwórka czy ósemka?”, przycisk i link do artykułu. Bez ceny. Na telefonie zdjęcie na końcu |
| 3 | Od pierwszej rozmowy do wyceny | Połączone „Jak pracujemy” i „Jak liczymy moc”: rozmowa z Witoldem → analiza projektu → wycena z uzasadnieniem doboru. Mówi, czego się spodziewać (po quizie nie ma jeszcze mocy ani ceny). Obok 3–6 tys. zł i opinia o doborze |
| 4 | Kto montuje pompę i kto ją potem serwisuje? | Zdjęcie ekipy, krótko o Igorze (bez kontraktów B2B i podpisu), obok historia z Wigilii o pomocy po montażu i ocena 4,9★. Pod spodem 5 kafelków serwisu (Daikin, części, 24 h*, przeglądy, jeden numer). Zastępuje osobne sekcje Igora, opinii i serwisu |
| 5 | FAQ dla budującego (10 pytań) | Na górze: kiedy się odezwać, co przygotować, od czego zależy cena, co ustalić przed wylewkami, dotacja do nowego domu (Moje Ciepło). Bez osobnej sekcji dotacji i bez pytań o stare domy, gaz i awarię (nad listą: „Wymieniasz piec albo masz awarię? Zadzwoń”) |
| 6 | Finał + mapa zasięgu | Zaproszenie do rozmowy, telefon i jedno zdanie o zasięgu („czy do mnie dojadą?”). Bez liczb B2B i bez salonu (salon jest w FAQ i stopce) |

**Styl tekstu** (żeby strona nie brzmiała jak szablon): w akapitach pogrubiamy 1–2 kluczowe frazy (nie całe zdania w każdym akapicie); bez etykiet nad nagłówkami, bez dwukolorowych puent (limonkowy akcent tylko w hero), bez konstrukcji „X, nie Y” i zapewnień o własnej szczerości, każdy dowód (4,9★/62+, od 2019, status Daikin) w 1–2 miejscach. Opinie cytujemy w całości, bez dopisanych nagłówków. JetBrains Mono tylko w quizie, w pasku górnym i na mapie.

Strona nie ma menu (jeden cel), ma **jeden numer telefonu** i `noindex`, żeby nie konkurowała w SEO z `/pompy-ciepla/`.

## Quiz

| Krok | Budowa | Wymiana pieca | Awaria (wymiana zepsutego pieca) |
|---|---|---|---|
| Sytuacja | ✓ | ✓ | ✓ |
| Kod pocztowy (filtr zasięgu, `quiz.askPostcode`, teraz wyłączony) | ✓ „miejsca budowy” | ✓ | ✓ |
| Czym ogrzewasz dziś | – | ✓ | ✓ |
| Etap budowy (projekt / SSO / SSZ / wykończenie) | ✓ | – | – |
| Metraż | ✓ „według projektu” | ✓ | ✓ |
| Ocieplenie | – | ✓ | – |
| Grzejniki / podłogówka | ✓ | ✓ | – |
| Kiedy wybierasz wykonawcę ogrzewania | ✓ | – | – |
| Termin | – | ✓ | – |
| Co jeszcze ważne (PV, raty, cisza) | tylko gdy `quiz.askExtras: true` | tylko gdy `quiz.askExtras: true` | – |
| Region: Wielkopolska / Inne (zamiast kodu, gdy `askPostcode: false`) | ✓ | ✓ | ✓ |
| Kontakt | ✓ | ✓ | ✓ (najpierw przycisk „Zadzwoń teraz”) |
| **Razem** (kod albo region) | **7** | **8** | **5** |

Pierwsze pytanie: **„Na jakim etapie jest Twoja budowa?”** (`quiz.startSituation: 'budowa'`), a pod nim **od razu odpowiedzi**, bez akapitu wyjaśnień. Na górze „Krok 1 z 6 · ok. 2 min” i link **„Chodzi o istniejący dom”**: wraca do pytania „Od czego zaczynamy?” (budowa / wymiana / awaria, zdarzenie `quiz_switch_existing_house`). W payloadzie `situation_preset: true`, gdy ktoś został na ścieżce startowej. **Pod odpowiedziami** dowód zaufania „4,9★ w Google · 62+ opinii” (`trustLine`, link z `googleReviewsUrl`). **Ekran kontaktu** (ostatni krok): nagłówek i **jedno zdanie** zależą od aktualnych odpowiedzi, nie od reklamy wejściowej. Przykład dla budowy z podłogówką: „Witold oddzwoni w sprawie Twojej budowy” / „Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać.” Pełna tabela reguł, do zatwierdzenia przez Witolda: [`docs/kontakt-zdania.md`](docs/kontakt-zdania.md) **Zasada: najpierw aktualna ścieżka klienta, potem pierwszy pasujący wiersz, zawsze jeden komunikat** (tak samo dla nagłówka po cofnięciu i zmianie odpowiedzi). „Podłogówka i grzejniki” liczy się jako podłogówka, „Nie wiem” daje ogólne zdanie dla etapu (kod: `contactTitle()` i uporządkowana tablica `CONTACT_RULES` w `quiz.js`; test par odpowiedź → zdanie: `node tests/kontakt-zdania.test.js` przy uruchomionym `python3 -m http.server 8765`). Bez ramki z podsumowaniem i bez dopisków pod polami. Pola: Imię → Telefon → E-mail (opcjonalnie), potem zgoda, informacja o danych i przycisk **„Proszę o telefon”**. Przy awarii nad formularzem zostaje przycisk „Pilne? Zadzwoń”.

**Stare odpowiedzi nie przeciekają:** tekst na ekranie kontaktu, ocena leada, podziękowanie i payload biorą tylko odpowiedzi z kroków aktywnych na obecnej ścieżce (`activeAnswers()`). Np. budowa → wstecz → awaria: w zgłoszeniu nie ma etapu budowy ani ogrzewania z poprzedniej ścieżki.

Podział ról: **hero mówi, dlaczego warto, quiz zadaje pytanie, ekran kontaktu mówi, kto zadzwoni i o czym porozmawiacie.**

Podziękowanie zależy od ścieżki. Dla budowy: „Co omówimy” (etap budowy, instalacja, Moje Ciepło) i „Co dalej” zależne od etapu (projekt → rozmowa o projekcie i materiałach do wyceny; wykończenie → co już wykonano i co uzgodnić przed montażem).

Świadome decyzje:
- **Bez cen i bez mocy „z metrażu”.** Brief: cen na stronie nie ma, a podawanie kW z metrażu przeczyłoby przekazowi „dobór z obliczeń”. Wynik quizu to wnioski i następne kroki.
- **Odpowiedzi w 1. pytaniu różnią się od pierwszych słów:** „Buduję dom”, „Piec działa, ale chcę go wymienić”, „Piec się zepsuł, chcę pompę ciepła zamiast niego”. Kafelek awarii nazywa usługę, żeby nie zgłaszały się osoby szukające naprawy kotła. Karty pod hero mają te same nazwy.
- **Jedna nazwa akcji:** każdy przycisk, który otwiera pytania, to „Umów rozmowę o doborze”; przycisk wysyłki to „Proszę o telefon”. Nie „Zacznij dobór”, bo sugerowało, że po pytaniach zobaczę moc albo cenę. Obietnica jest rozdzielona wprost: **teraz** rozmowa z Witoldem, **po analizie projektu** uzasadnienie doboru i wycena (podpowiedź pod 1. pytaniem, krok 2 „Jak pracujemy”). Na stronie nie używamy słowa „quiz”.
- **Formularz kontaktu:** imię, telefon, e-mail (opcjonalnie) i jedna zgoda. Bez pola „Kiedy dzwonić”. Strona niczego nie wysyła klientowi: po formularzu oddzwania Witold (`advisorName`).
- **Pytanie o dodatki (PV, raty, cisza) jest domyślnie wyłączone.** Doradca porusza te tematy w rozmowie. Włącz je (`quiz.askExtras`) do testu A/B długiej ścieżki.
- **Jedna zgoda w formularzu, wymagana i widoczna:** „Zgadzam się na kontakt telefoniczny i mailowy. Polityka prywatności.” (link z `privacyUrl`). Bez niej formularz się nie wyśle. W payloadzie `consents.contact` z treścią zgody. Zgód marketingowych nie zbieramy.
- **Jedno przejście na pytanie:** szybkie podwójne kliknięcie nie pomija kroku. Wysłanie formularza wymaga sprawdzonego kodu pocztowego.

### Zasięg (`serviceArea` w `config.js`)

> **Teraz wyłączone** (`quiz.askPostcode: false`) na czas porównania 1:1 ze starym landingiem w tych samych reklamach. Quiz nie pyta o kod, każdy wysłany formularz wysyła `generate_lead` (i `Lead` do Mety), w payloadzie `service_zone: "nie_pytano"` i `qualification_status: "do_potwierdzenia_dojazdu"`. Zamiast kodu przed formularzem jest jeden ekran „Gdzie budujesz dom?” / „Gdzie jest dom?” z odpowiedziami **Wielkopolska** / **Inne** (pole `region` w payloadzie). Niczego nie filtruje, tylko daje doradcy informację przed telefonem. Strona nadal mówi o zasięgu „do ok. 150 km od Poznania” (nagłówek, mapa). Kroki: budowa 6, wymiana 7, awaria 4. Po teście ustaw `askPostcode: true`, żeby wrócił filtr opisany niżej.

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

Punktacja (wersja 2, w payloadzie `score_version: 2`):

| Sygnał | Punkty |
|---|---|
| Awaria | +30 |
| Wymiana: termin do 6 mies. / w ciągu roku / „zbieram informacje” | +30 / +10 / −10 |
| Wymiana lub awaria: węgiel, gaz, pellet, olej | +20 |
| Wymiana: ocieplony / nieocieplony | +10 / −10 |
| Budowa: podany etap | +20 |
| Budowa: wykonawca w najbliższym miesiącu / za 2–3 mies. / „nie wiem” | +40 / +20 / −10 |
| PV/magazyn; dotacja (gdy `askExtras`) | +10; +5 |

**A ≥ 50, B 25–49, C < 25.** Przykład: projekt + wybór wykonawcy w ciągu miesiąca = 60 pkt, A. Adres spoza zasięgu nigdy nie trafia do formularza. Progi do kalibracji po ok. 100 rozmowach; przy zmianie wag podbij `SCORE_VERSION` w `quiz.js`, żeby nie mieszać ocen w raportach.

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
  "contact": { "name": "Jan", "phone": "+48600123456", "email": "" },
  "consents": { "legal_basis_contact": "art. 6 ust. 1 lit. b RODO", "contact": { "granted": true, "text": "Zgadzam się na kontakt telefoniczny i mailowy. Polityka prywatności: https://niezaleznydom.pl/polityka-prywatnosci/" }, "recorded_at": "...", "page": "..." },
  "tracking": { "utm_source": "...", "gclid": "...", "gbraid": "...", "wbraid": "...", "fbclid": "...", "fbp": "...", "fbc": "...", "landing_url": "...", "referrer": "..." }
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
| `phone_click` | klik w **dowolny** link `tel:`, także w quizie | `link_location`, `quiz_step` |

- **Google Ads:** konwersja na `generate_lead` z enhanced conversions (`user_data`). Konwersję „lead kwalifikowany” (potwierdzony dojazd i potrzeba doboru) oraz dalsze etapy (audyt, umowa) importuj z CRM przez Data Manager, kluczem jest `gclid`. Leady ze strefy granicznej trafiają do reklam dopiero po potwierdzeniu przez doradcę. Po 30–50 konwersjach kwalifikowanych zmień strategię stawek na optymalizację konwersji.
- **Meta:** `fbq('track','Lead', …, {eventID})` tylko dla leadów w zasięgu. Ten sam `event_id` wysyłaj z serwera przez Conversions API (deduplikacja).
- **Telefony:** `phone_click` to tylko kliknięcie. Wynik rozmowy (odebrana, kwalifikowana) rejestruj w CRM, np. przez numer śledzący lub notatkę doradcy. Przy awarii telefon jest pełnoprawnym kanałem pozyskania.

## Czerwone linie z briefu (sprawdzone w treści)

- Brak cen, promocji i sztucznej presji czasu.
- Liczby wyłącznie z sekcji 7 briefu i ze strony firmy: 350+ pomp ciepła (zamiast „1000+ instalacji”, które dotyczy całego OZE i na stronie o pompach myli), 4,9★/62+ (zmiana z 142 na prośbę klienta), 12 lat, 24 h, od 2019, 9 dni, 3–6 tys. zł. Do tego 20+ lat doświadczenia Igora i kwota dotacji Moje Ciepło z zastrzeżeniem. Liczby B2B (240+, 18 wspólnot, 16 pomp) zdjęte ze strony: inwestorowi nie odpowiadają na „czy do mnie dojadą?”.
- 24 h serwisu zawsze z dopiskiem o obszarze serwisowym.
- Gaz: „ostatnio potaniał”, a wzrost kosztów tylko jako prognoza związana z ETS2, bez dat i kwot.
- Dotacje jako „do X tys. zł przy spełnieniu warunków”, bez mieszania programów i bez dat naboru.
- Nie komunikujemy samego montażu, sprzętu klienta ani innych marek. FAQ mówi wprost, że tego nie robimy.

## Nagłówek w hero: decyzja (12.12.2026)

**Nagłówek:** „Jakiej mocy pompy ciepła potrzebuje Twój dom? / Policzymy to i pokażemy dlaczego.” Pod nim dwie linie: **„Moc dobieramy z projektu, nie z samego metrażu.”** (pogrubione) i „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.”

Dlaczego: „Dobierzemy pompę ciepła do Twojego projektu” (poprzedni nagłówek) mówi, co firma robi. „Policzymy to i pokażemy dlaczego” daje powód, żeby porozmawiać właśnie z nami: inwestor nie musi brać proponowanej mocy na wiarę. „Pompy ciepła” celowo w pełnym brzmieniu: nagłówek ma być zrozumiały bez kontekstu reklamy.

**Jedna wersja strony (decyzja klienta):** zostaje tylko wersja „budowa”. Quiz od razu pyta o etap budowy; osoby z istniejącym domem mają link „Chodzi o istniejący dom”. Wersje dla wymiany pieca, awarii i Daikin usunięte.

### Historia decyzji

Najpierw ten nagłówek był testowany tylko w `?v=budowa`. Odpowiedź na „dlaczego oni?”: nie musisz wierzyć nam na słowo, pokażemy, skąd wzięła się moc pompy, a potem sami ją zamontujemy i będziemy serwisować. Dwa powody do kontaktu: przed zakupem rozumiem, za co płacę; po zakupie wiem, do kogo zadzwonić. Linia „Pompy ciepła Daikin do nowych domów · Poznań i okolice” nad nagłówkiem celowo pominięta (etykiety nad nagłówkiem usunięte na prośbę klienta); Daikin i Poznań są w tekście pod nagłówkiem.

**Pytania klienta (komentarze do podglądu, 12.12.2026):**
1. Czy da się napisać nagłówek, który celuje głównie w budujących nowy dom, ale nie wyklucza osób wymieniających piec?
2. Skoro montujemy tylko Daikin, czy wspominać o tym już w nagłówku?
3. Czy „Dobierzemy pompę ciepła do Twojego projektu” to największa wartość i wyróżnik Niezależnego Domu, który chcemy komunikować?

**Wnioski:**
- „Dobór” obiecuje każdy instalator, więc to słaby wyróżnik. Trudne do skopiowania jest połączenie trzech rzeczy: obliczenia robi inżynier (Igor), montuje własna ekipa (te same osoby od 2019 r.), a po montażu serwisujemy sami jako Autoryzowany Serwis Daikin z magazynem części w Poznaniu.
- Daikin w nagłówku: raczej tak. To fakt (montujemy tylko Daikin), marka kojarzy się z jakością i odsiewa szukających najtańszej pompy. Sama marka nie wyróżnia nas na tle innych instalatorów Daikin, więc musi iść w parze z obliczeniami, własną ekipą i serwisem.
- (Wcześniej rozważane, nieaktualne po decyzji o jednej wersji) Nagłówka budowlanego nie rozciągać na wszystkie kampanie: modernizacja ma „Jeśli pompa się u Ciebie nie opłaci, usłyszysz to przed wyceną”, awaria najpierw telefon, Daikin własny serwis i części w Poznaniu.

**Warianty rozważane wcześniej** (pierwsza linia / druga linia na zielono, nie wdrożone). Unikamy konstrukcji „X, nie Y” (styl tekstu).

| | Pierwsza linia | Druga linia |
|---|---|---|
| A | Budujesz dom albo wymieniasz piec? | Pompa ciepła Daikin policzona dla Twojego domu, z montażem i serwisem. |
| **B (rekomendacja)** | Pompa ciepła Daikin do nowego domu i przy wymianie pieca. | Liczymy, montujemy i serwisujemy sami. |
| C | Budujesz dom? Wymieniasz piec? | Pompę Daikin dobierze inżynier, a nasz serwis zostanie z Tobą po montażu. |
| D | Pompa ciepła Daikin do Twojego domu. | Najpierw obliczenia, potem montaż własną ekipą i serwis w Poznaniu. |

**Dlaczego wtedy B:** jest krótki, mówi do obu grup, a w drugiej linii są trzy wyróżniki.

**Jak wdrożyć:** `h1` i `h1Accent` w wariancie `default` w `assets/js/config.js` oraz domyślny tekst w `index.html`. Najlepiej jako test A/B przeciw obecnemu nagłówkowi.

## ⚠️ Do potwierdzenia przed publikacją

0. **Przykład doboru: Tarnowo Podgórne** (zastąpił zmyśloną realizację ze Skórzewa). Fakty wyłącznie z artykułu na blogu firmy (link w sekcji): ok. 140 m², dom murowany, podłogówka, dogrzewany garaż, Daikin 4 kW, zasobnik 230 l, montaż w wycenie, umowa przed montażem. Kwoty 41 000 zł brutto z artykułu **nie podajemy** (decyzja: na razie bez cen; do testu razem z ceną w FAQ). **Do uzupełnienia z artykułu:** liczby z obliczeń (zapotrzebowanie w kW, nazwa modelu, wydajność w temperaturze projektowej). Sekcja „Co sprawdziliśmy / jak uzasadniliśmy” jest teraz napisana bez liczb, bo artykuł nie był dostępny przy pisaniu; konkretne wartości mocno ją wzmocnią. Zdjęcie kotłowni jest z innej realizacji (tak opisane). Do sprawdzenia z Witoldem: czy w rozmowie podaje szacunek zużycia prądu (obiecuje to tekst w `?v=budowa`).

1. **Status Daikin.** Brief mówi „Autoryzowany Serwis Daikin”, a lokalizator Daikin opisuje firmę jako „Certyfikowany instalator oraz dystrybutor produktów Daikin”. Użyjcie brzmienia, które macie na piśmie (zasady Google Ads dot. wprowadzania w błąd). **Zmienia się je w jednym miejscu:** `daikinStatus` w `config.js` (pasek górny, hero, sekcje lęków, opieki i procesu). W sekcji „Kto montuje pompę i kto ją potem serwisuje?” jest link do wpisu firmy w lokalizatorze (`daikinLocatorUrl`).
2. **Adres salonu:** Dąbrowskiego 529A czy Unruga 42 (KRS) → `config.js` + `index.html`.
3. **NIP / KRS** → `config.js` (wymagane przez Google: jasna informacja, kto prowadzi stronę).
4. **Obszar serwisu 24 h** – dokładne brzmienie (przypis w sekcji 4). Strona obiecuje, że czas reakcji dla adresu potwierdzamy przy wycenie, więc doradca musi to robić.
5. **Czas oddzwonienia** → `contactPromise` w `config.js` (jedyna negatywna opinia dotyczyła czekania na ofertę). Imię osoby obsługującej leady (`advisorName`: Witold) jest potwierdzone.
6. **Igor: rola i cytat.** Na stronie: „Właściciel · projektowanie i wykonawstwo instalacji” (`data-igor-role` w `index.html`) i puenta marki z briefu jako jego cytat. Potrzebna jego akceptacja.
7. **Opinie** – **brakuje linku do wizytówki Google** (`googleReviewsUrl` pusty: ocena 4,9★ w hero, przy pytaniu i w sekcji o ekipie nie jest klikalna). Dodać też imiona autorów (za zgodą).
8. **Zdjęcia** (główny blocker kreatywny):
   - Tło nagłówka to na razie **wizualizacja Daikin** (`assets/img/hero-b.webp`). Docelowo zdjęcie z własnej realizacji nowego domu z jednostką zewnętrzną: podmiana w `styles.css` (`--hero-img` w `.hero__bg`). Sprawdzić, czy materiały producenta można używać w reklamach.
   - Portret Igora: `assets/img/igor.webp` (gotowe).
   - Zdjęcie montera od Daikin Europe **nie jest użyte**: to zdjęcie producenta, nie nasz pracownik, a strona nie może sugerować, że to nasza ekipa.
   - Zdjęcie kotłowni w przykładzie z Tarnowa jest z innej realizacji (tak podpisane). Najlepiej podmienić na zdjęcie z Tarnowa, jeśli inwestor się zgodzi.
   - Podpis Igora (`podpis-igor.webp`) nie jest już używany na stronie (sekcja o Igorze skrócona).
9. **Logo** – jest logo PNG od firmy; docelowo wersja SVG.
10. **Dotacje.** Stan naborów (Moje Ciepło, Czyste Powietrze, PME2) w dniu publikacji. Na stronie zostało tylko Moje Ciepło (pytanie w FAQ). Potwierdzić zapis „wniosek składa się po uruchomieniu pompy” (FAQ i podziękowanie w quizie).
11. **Polityka prywatności** – adres potwierdzony; sprawdzić opis przekazywania zahashowanych danych do Google/Meta. Warto dać do przeglądu prawnikowi.
12. **Filtr zasięgu** – listy prefiksów kodów to przybliżenie. Do uzgodnienia z ekipą (pełne kody lub miejscowości).
13. **Linia zaufania przy quizie** (`trustLine`) – sprawdzić liczby opinii w dniu publikacji.
14. **Współpraca z innymi ekipami na budowie** (FAQ, obawy, „Jak pracujemy przy nowym domu”) – opisane tylko w zakresie, który firma realnie wykonuje (uzgodnienia przed instalacjami i wylewkami, montaż, uruchomienie). Sprawdzić z Igorem, czy nic nie obiecuje za dużo.

## Testy A/B na start

1. **Start quizu:** od etapu budowy (`startSituation: 'budowa'`, 6 kroków) vs od wyboru sytuacji (`startSituation: ''`, 7 kroków). Patrzeć na CR i na odsetek kliknięć „Chodzi o istniejący dom”.
2. **Meta:** dowód obsługi przy pierwszym pytaniu (`trustLine`) vs bez niego.
3. Budowa: pytanie o termin wyboru wykonawcy vs bez niego (wpływ na odpad i trafność oceny A).
4. Długa ścieżka (`quiz.askExtras: true`) vs krótka.
5. Pierwsze pytanie: „sytuacja” vs „kod pocztowy”.
6. **Później, po zebraniu danych bez ceny:** orientacyjna kwota w FAQ „Ile kosztuje…” (dom ok. 150 m², cena z montażem i po dotacji Moje Ciepło obok siebie) vs bez kwot. Mierzyć liczbę i jakość leadów, nie tylko CR.

## Jak ocenić skuteczność

**Główna miara: koszt kwalifikowanego leada (CPQL)** dla każdego kanału = wydatki reklamowe ÷ liczba **unikalnych** kontaktów, z którymi doradca potwierdził możliwość dojazdu oraz potrzebę doboru i wyceny. Liczą się kontakty z formularza **i z telefonu**. Osobę, która skorzystała z obu, liczymy raz.

Pomocnicze wskaźniki, które pokazują, *gdzie* zmiana zadziałała: start rate (sesje z odpowiedzią na pytanie 1), odpad na każdym kroku (`quiz_step`), odsetek wysłanych formularzy, udział strefy granicznej i spoza zasięgu, kliknięcia w telefon, czas do pierwszego kontaktu (pilne < 15 min). O tym, czy strona realizuje cel biznesowy, decydują wyniki rozmów i CPQL.

**Dla nowych domów osobno:**
- CPQL dla budowy, liczony oddzielnie dla Google i Mety (różne intencje, różne koszty).
- Udział budowy w kampaniach mieszanych (np. marka Daikin, Meta szeroka), żeby wiedzieć, czy strona przyciąga właściwych ludzi (odsetek kliknięć „Chodzi o istniejący dom”).
- Odsetek rozmów z budową, po których inwestor przekazał materiały (projekt, rzuty) albo zaczęła się wycena. Lead z budowy zamyka się później niż awaria, więc sama liczba formularzy nie wystarcza.
