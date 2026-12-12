# Niezależny Dom – landing page pompy ciepła z quizem

Landing page dla ruchu z **Google Ads** i **Meta Ads** (pompy ciepła Daikin, Poznań i do 150 km).
Zamiast klasycznego formularza jest **quiz kwalifikujący**: sortuje leady według segmentu, etapu, typu domu i zasięgu.

**Główny odbiorca: osoba, która buduje dom** (decyzja po raporcie „Pompy ciepła do nowych domów”). Domyślne wejście mówi do inwestora z projektem lub budową w toku. Wymiana pieca i awaria zostają jako pełnoprawne ścieżki pod tym samym adresem: reklamy o wymianie i awarii otwierają stronę we własnym wariancie (`?v=modernizacja`, `?v=awaria`).

> Uwaga: brief firmy dawał budowie priorytet średni/niski. Ta wersja świadomie go odwraca. Jeśli firma chce wrócić do modernizacji jako głównego segmentu, wystarczy zmienić `variants.default` w `config.js` (nagłówek i `order`).

Strona jest w pełni statyczna (HTML + CSS + JS, bez kroku budowania). Można ją wrzucić na dowolny hosting (Vercel, Netlify, serwer z WordPressem jako podkatalog, GitHub Pages).

```
index.html              – treść strony (sekcje 1–9)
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

Kolejność sekcji prowadzi inwestora od „z kim i jak” do zostawienia kontaktu. Sąsiednie sekcje mają różne tło.

| # | Sekcja | Po co |
|---|---|---|
| 1 | Hero + pierwsze pytanie quizu | Nagłówek z wariantu i dwie krótkie linie pod nim (domyślnie: **„Moc pompy dobieramy z projektu, nie z samego metrażu.”** pogrubione / „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.” zwykłym krojem; w `lead` `**…**` = pogrubienie, `\n` = nowa linia), pierwsze pytanie. Hierarchia: pytanie duże i białe (`text-wrap: balance`), zielona odpowiedź osobnym blokiem ok. 85% wielkości pytania, 6 px niżej; zdanie o doborze z projektu 18 px pogrubione, zdanie o montażu 16 px zwykłe (na telefonie nie zmniejszamy ich poniżej tych rozmiarów). W wariantach z `heroCase` zamiast czterech liczb jest karta „Dlaczego 4 kW do domu 140 m²?” (link do sekcji z przykładem). **Na telefonie:** nagłówek → uzasadnienie → (awaria: przycisk „Zadzwoń”) → pierwsze pytanie → karta / liczby. Na 360×640 w wariancie domyślnym widać pytanie i wszystkie trzy odpowiedzi |
| 2 | „Budowa, wymiana pieca albo awaria” + „Jak pracujemy przy nowym domu” | Karty w kolejności wariantu, pierwsza wyróżniona. Pod nimi 3 kroki procesu przy budowie |
| 3 | Igor + ekipa | „Pompy dobiera u nas Igor Kotwicki, inżynier instalacji.” Cytat z podpisem Igora (`podpis-igor.webp`), kontrakty, uprawnienia, imiona zespołu z opinii. Pod spodem zdjęcie ekipy montażowej (`ekipa.webp`) |
| 4 | Jak liczymy moc pompy | OZC: w nowym domu z projektu, w istniejącym z oględzin. 3–6 tys. zł, opinia o doborze („Miałem kontakt z kilkoma firmami…”) |
| 5 | Opinie z Google | Pełne cytaty, bez dopisanych nagłówków. Teraz 3 opinie (klasa `reviews--3`): czekamy na 1–2 kolejne, najlepiej od osób, które budowały dom. Miejsce na realizację nowego domu (szablon w komentarzu HTML) |
| 6 | Serwis po montażu | Historia z Wigilii, serwis Daikin, magazyn części, 24 h z zastrzeżeniem obszaru, jeden numer |
| 7 | Dotacje i finansowanie | Moje Ciepło pierwsze (wniosek po uruchomieniu pompy), potem Czyste Powietrze i PME2 |
| 8 | FAQ (13 pytań) | Najpierw pytania inwestora, w tym „Ile kosztuje pompa ciepła do nowego domu?” (bez kwot: od czego zależy cena i kiedy ją podajemy). Pytania o stare domy na końcu |
| 9 | Finał + mapa zasięgu | „Masz projekt albo budowa już ruszyła?” i przycisk „Umów rozmowę o doborze” |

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

Pierwsze pytanie: **„Od czego zaczynamy?”**, a pod nim **od razu odpowiedzi**, bez akapitu wyjaśnień (pytanie ma prowadzić wzrok prosto do odpowiedzi). Na górze „Krok 1 z 7 · ok. 2 min” (przed wyborem liczba kroków ścieżki pierwszej odpowiedzi z `order`, potem właściwa). Kolejność odpowiedzi zależy od wariantu (`order`). **Pod odpowiedziami** krótki dowód zaufania „4,9★ w Google · 62+ opinii” (`trustLine`, link z `googleReviewsUrl`). Informacja, kto oddzwoni, jest **przy polu „Telefon”**, gdzie odpowiada na obawę „po co mój numer”: budowa „Oddzwoni Witold, żeby omówić Twój dom. Projektu nie musisz teraz wysyłać.”, wymiana „…Nic nie musisz teraz wysyłać.”, awaria „Oddzwonimy jak najszybciej, żeby ustalić termin wymiany.”

Podział ról na pierwszym ekranie: **hero mówi, dlaczego warto, quiz zadaje pytanie, formularz wyjaśnia, po co numer.**

Podziękowanie zależy od ścieżki. Dla budowy: „Co omówimy” (etap budowy, instalacja, Moje Ciepło) i „Co dalej” zależne od etapu (projekt → rozmowa o projekcie i materiałach do wyceny; wykończenie → co już wykonano i co uzgodnić przed montażem).

Świadome decyzje:
- **Bez cen i bez mocy „z metrażu”.** Brief: cen na stronie nie ma, a podawanie kW z metrażu przeczyłoby przekazowi „dobór z obliczeń”. Wynik quizu to wnioski i następne kroki.
- **Odpowiedzi w 1. pytaniu różnią się od pierwszych słów:** „Buduję dom”, „Piec działa, ale chcę go wymienić”, „Piec się zepsuł, chcę pompę ciepła zamiast niego”. Kafelek awarii nazywa usługę, żeby nie zgłaszały się osoby szukające naprawy kotła. Karty pod hero mają te same nazwy.
- **Jedna nazwa akcji:** każdy przycisk, który otwiera pytania, to „Umów rozmowę o doborze”; przycisk wysyłki to „Chcę porozmawiać o doborze”. Nie „Zacznij dobór”, bo sugerowało, że po pytaniach zobaczę moc albo cenę. Obietnica jest rozdzielona wprost: **teraz** rozmowa z Witoldem, **po analizie projektu** uzasadnienie doboru i wycena (podpowiedź pod 1. pytaniem, krok 2 „Jak pracujemy”). Na stronie nie używamy słowa „quiz”.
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

## Warianty wejścia (message match)

Jeden adres, wariant dopasowany do reklamy. Wariant ustala nagłówek, kartę z przykładem w hero (`heroCase`: `default`, `budowa`), start quizu (`startSituation`), kolejność odpowiedzi w 1. pytaniu i kart pod hero (`order`) i to, czy w hero jest linia „Piec padł? Zadzwoń” (`urgentPhone`).

| Wariant | Nagłówek | `order` | Telefon w hero |
|---|---|---|---|
| `default` (brak parametru) | „Jakiej mocy pompy ciepła potrzebuje Twój dom? Policzymy to i pokażemy dlaczego.” Quiz od „Od czego zaczynamy?” (nie wyklucza wymiany pieca) | budowa, wymiana, awaria | – |
| `budowa` | Ten sam nagłówek co `default`. **Quiz bez pytania o sytuację:** zaczyna od „Na jakim etapie jest Twoja budowa?” (`startSituation`), z linkiem „Chodzi o istniejący dom” (wraca do wyboru, zdarzenie `quiz_switch_existing_house`). W payloadzie `situation_preset: true` | – (pierwsze pytanie: etap) | – |
| `modernizacja` | „Wymiana pieca na pompę ciepła. Także w starszym domu z grzejnikami.” | wymiana, awaria, budowa | – |
| `awaria` | „Piec padł? Wymiana na pompę ciepła od 9 dni.” | awaria, wymiana, budowa | ✓ |
| `daikin` | „Pompy ciepła Daikin Altherma z montażem i serwisem.” | budowa, wymiana, awaria | – |

**W reklamach ustawiaj wariant jawnie** w końcowym URL: `?v=budowa`, `?v=modernizacja`, `?v=awaria`, `?v=daikin` (albo `#v-budowa`). Automatyczne dopasowanie po `utm_term` / `utm_campaign` / `utm_content` / `keyword` to tylko zabezpieczenie. Sprawdza warianty w kolejności `variantOrder` (awaria, budowa, modernizacja, daikin), więc „daikin do nowego domu” trafia do budowy, a nie do marki.

Teksty są w `config.js` → `variants`.

## Czerwone linie z briefu (sprawdzone w treści)

- Brak cen, promocji i sztucznej presji czasu.
- Liczby wyłącznie z sekcji 7 briefu i ze strony firmy: 350+ pomp ciepła (zamiast „1000+ instalacji”, które dotyczy całego OZE i na stronie o pompach myli), 4,9★/62+ (zmiana z 142 na prośbę klienta), 12 lat, 24 h, od 2019, 9 dni, 3–6 tys. zł, 240+ B2B, 18 wspólnot, 16 pomp. Do tego 20+ lat doświadczenia Igora (sekcja 2), 70°C (sekcja 3) i kwoty dotacji z zastrzeżeniem.
- 24 h serwisu zawsze z dopiskiem o obszarze serwisowym.
- Gaz: „ostatnio potaniał”, a wzrost kosztów tylko jako prognoza związana z ETS2, bez dat i kwot.
- Dotacje jako „do X tys. zł przy spełnieniu warunków”, bez mieszania programów i bez dat naboru.
- Nie komunikujemy samego montażu, sprzętu klienta ani innych marek. FAQ mówi wprost, że tego nie robimy.

## Nagłówek w hero: decyzja (12.12.2026)

**Główny nagłówek (`default` i `budowa`):** „Jakiej mocy pompy ciepła potrzebuje Twój dom? / Policzymy to i pokażemy dlaczego.” Pod nim dwie linie: **„Moc dobieramy z projektu, nie z samego metrażu.”** (pogrubione) i „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.”

Dlaczego: „Dobierzemy pompę ciepła do Twojego projektu” (poprzedni nagłówek) mówi, co firma robi. „Policzymy to i pokażemy dlaczego” daje powód, żeby porozmawiać właśnie z nami: inwestor nie musi brać proponowanej mocy na wiarę. „Pompy ciepła” celowo w pełnym brzmieniu: nagłówek ma być zrozumiały bez kontekstu reklamy.

**Jeden nagłówek, dwa starty quizu:** z reklamy o budowie (`?v=budowa`) od razu „Na jakim etapie jest Twoja budowa?”; przy wejściu ogólnym „Od czego zaczynamy?”, żeby nie wykluczyć osób wymieniających piec. W obu przypadkach pod pytaniem od razu odpowiedzi.

Modernizacja, awaria i Daikin mają własne nagłówki (patrz tabela wariantów).

### Historia decyzji

Najpierw ten nagłówek był testowany tylko w `?v=budowa`. Odpowiedź na „dlaczego oni?”: nie musisz wierzyć nam na słowo, pokażemy, skąd wzięła się moc pompy, a potem sami ją zamontujemy i będziemy serwisować. Dwa powody do kontaktu: przed zakupem rozumiem, za co płacę; po zakupie wiem, do kogo zadzwonić. Linia „Pompy ciepła Daikin do nowych domów · Poznań i okolice” nad nagłówkiem celowo pominięta (etykiety nad nagłówkiem usunięte na prośbę klienta); Daikin i Poznań są w tekście pod nagłówkiem.

**Pytania klienta (komentarze do podglądu, 12.12.2026):**
1. Czy da się napisać nagłówek, który celuje głównie w budujących nowy dom, ale nie wyklucza osób wymieniających piec?
2. Skoro montujemy tylko Daikin, czy wspominać o tym już w nagłówku?
3. Czy „Dobierzemy pompę ciepła do Twojego projektu” to największa wartość i wyróżnik Niezależnego Domu, który chcemy komunikować?

**Wnioski:**
- „Dobór” obiecuje każdy instalator, więc to słaby wyróżnik. Trudne do skopiowania jest połączenie trzech rzeczy: obliczenia robi inżynier (Igor), montuje własna ekipa (te same osoby od 2019 r.), a po montażu serwisujemy sami jako Autoryzowany Serwis Daikin z magazynem części w Poznaniu.
- Daikin w nagłówku: raczej tak. To fakt (montujemy tylko Daikin), marka kojarzy się z jakością i odsiewa szukających najtańszej pompy. Sama marka nie wyróżnia nas na tle innych instalatorów Daikin, więc musi iść w parze z obliczeniami, własną ekipą i serwisem.
- Nagłówka budowlanego nie rozciągamy na wszystkie kampanie: modernizacja ma „Jeśli pompa się u Ciebie nie opłaci, usłyszysz to przed wyceną”, awaria najpierw telefon, Daikin własny serwis i części w Poznaniu.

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

0. **Przykład doboru: Tarnowo Podgórne** (zastąpił zmyśloną realizację ze Skórzewa). Fakty wyłącznie z artykułu na blogu firmy (link w sekcji): ok. 140 m², dom murowany, podłogówka, dogrzewany garaż, Daikin 4 kW, zasobnik 230 l, montaż w wycenie, umowa przed montażem. Kwoty 41 000 zł brutto z artykułu **nie podajemy** (decyzja: na razie bez cen; do testu razem z ceną w FAQ). Zdjęcie kotłowni jest z innej realizacji (tak opisane). Do sprawdzenia z Witoldem: czy w rozmowie podaje szacunek zużycia prądu (obiecuje to tekst w `?v=budowa`).

1. **Status Daikin.** Brief mówi „Autoryzowany Serwis Daikin”, a lokalizator Daikin opisuje firmę jako „Certyfikowany instalator oraz dystrybutor produktów Daikin”. Użyjcie brzmienia, które macie na piśmie (zasady Google Ads dot. wprowadzania w błąd). **Zmienia się je w jednym miejscu:** `daikinStatus` w `config.js` (pasek górny, hero, sekcje lęków, opieki i procesu). W sekcji „Po montażu” jest link do wpisu firmy w lokalizatorze (`daikinLocatorUrl`).
2. **Adres salonu:** Dąbrowskiego 529A czy Unruga 42 (KRS) → `config.js` + `index.html`.
3. **NIP / KRS** → `config.js` (wymagane przez Google: jasna informacja, kto prowadzi stronę).
4. **Obszar serwisu 24 h** – dokładne brzmienie (przypis w sekcji 6). Strona obiecuje, że czas reakcji dla adresu potwierdzamy przy wycenie, więc doradca musi to robić.
5. **Czas oddzwonienia** → `contactPromise` w `config.js` (jedyna negatywna opinia dotyczyła czekania na ofertę). Imię osoby obsługującej leady (`advisorName`: Witold) jest potwierdzone.
6. **Igor: rola i cytat.** Na stronie: „Właściciel · projektowanie i wykonawstwo instalacji” (`data-igor-role` w `index.html`) i puenta marki z briefu jako jego cytat. Potrzebna jego akceptacja.
7. **Opinie** – **brakuje linku do wizytówki Google** (`googleReviewsUrl` pusty: ocena 4,9★ w hero, przy pytaniu i w sekcji opinii nie jest klikalna). Dodać też imiona autorów (za zgodą).
8. **Zdjęcia** (główny blocker kreatywny):
   - Tło nagłówka to na razie **wizualizacja Daikin** (`assets/img/hero-b.webp`). Docelowo zdjęcie z własnej realizacji nowego domu z jednostką zewnętrzną: podmiana w `styles.css` (`--hero-img` w `.hero__bg`). Sprawdzić, czy materiały producenta można używać w reklamach.
   - Portret Igora: `assets/img/igor.webp` (gotowe).
   - Zdjęcie montera od Daikin Europe **nie jest użyte**: to zdjęcie producenta, nie nasz pracownik, a strona nie może sugerować, że to nasza ekipa.
   - **Realizacja nowego domu** w sekcji opinii: szablon jest w komentarzu HTML (`TODO: realizacja nowego domu`). Zdjęcie, miejscowość, etap, na którym się zgłosili, co dobrano. Tylko prawdziwa realizacja za zgodą inwestora.
9. **Logo** – jest logo PNG od firmy; docelowo wersja SVG.
10. **Dotacje.** Stan naborów (Moje Ciepło, Czyste Powietrze, PME2) w dniu publikacji. Dla Mojego Ciepła potwierdzić zapis „wniosek składa się po uruchomieniu pompy” (sekcja dotacji i podziękowanie w quizie).
11. **Polityka prywatności** – adres potwierdzony; sprawdzić opis przekazywania zahashowanych danych do Google/Meta. Warto dać do przeglądu prawnikowi.
12. **Filtr zasięgu** – listy prefiksów kodów to przybliżenie. Do uzgodnienia z ekipą (pełne kody lub miejscowości).
13. **Linia zaufania przy quizie** (`trustLine`) – sprawdzić liczby opinii w dniu publikacji.
14. **Współpraca z innymi ekipami na budowie** (FAQ, obawy, „Jak pracujemy przy nowym domu”) – opisane tylko w zakresie, który firma realnie wykonuje (uzgodnienia przed instalacjami i wylewkami, montaż, uruchomienie). Sprawdzić z Igorem, czy nic nie obiecuje za dużo.

## Testy A/B na start

1. **Google / Meta (kampanie o nowym domu):** `?v=budowa` (ten sam nagłówek, start od etapu budowy, 6 kroków) vs wejście domyślne (start od wyboru sytuacji, 7 kroków). Patrzeć na CR i na odsetek kliknięć „Chodzi o istniejący dom”.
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
- Udział budowy w kampaniach mieszanych (np. marka Daikin, Meta szeroka), żeby wiedzieć, czy domyślny wariant przyciąga właściwych ludzi.
- Odsetek rozmów z budową, po których inwestor przekazał materiały (projekt, rzuty) albo zaczęła się wycena. Lead z budowy zamyka się później niż awaria, więc sama liczba formularzy nie wystarcza.
