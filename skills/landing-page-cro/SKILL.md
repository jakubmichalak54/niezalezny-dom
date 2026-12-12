---
name: landing-page-cro
description: Metoda budowy i poprawiania landing page'a nastawionego na konwersję (CRO) dla drogich, rzadko kupowanych usług (instalacje, pompy ciepła, fotowoltaika, remonty, usługi B2C/B2B z wyceną), gdzie celem jest kwalifikowany lead do rozmowy z doradcą, często przez quiz zamiast formularza. Używaj zawsze, gdy użytkownik prosi o landing page, stronę pod Google Ads lub Meta Ads, stronę z quizem albo formularzem leadowym, audyt UX/CRO strony, poprawę konwersji, kolejność sekcji, nagłówek hero, ekran kontaktu, copy „żeby nie wyglądało jak AI”, albo wdrożenie uwag z audytu landingu, także gdy nie pada słowo „CRO”.
---

# Landing page z focusem na CRO

Skill opisuje metodę, która powstała przy budowie landingu niezaleznydom.pl (pompy ciepła Daikin, Poznań, quiz kwalifikujący). Metoda nadaje się do każdej usługi, którą klient kupuje rzadko, drogo i bez kompetencji do oceny oferty. W takich zakupach główną walutą jest **zmniejszenie ryzyka złej decyzji**, nie cena. Cała strona ma odpowiadać na dwa pytania klienta:

1. **Przed zakupem:** czy rozumiem, za co płacę? („Pokażemy Ci, skąd wzięła się moc pompy”.)
2. **Po zakupie:** czy wiem, do kogo zadzwonić, gdy coś się zepsuje? („Sami montujemy i serwisujemy”.)

Szczegóły są w plikach `references/`. Czytaj je, kiedy dochodzisz do danego etapu:
- `references/quiz-i-kontakt.md`: pytania quizu, ekran kontaktu z regułami tekstu, payload, ocena leada, pomiar, zgody.
- `references/copy-bez-ai.md`: jak pisać, żeby strona nie wyglądała na wygenerowaną, oraz zasady Kruga („Nie każ mi myśleć”).
- `references/case-niezalezny-dom.md`: cała droga projektu, wersja po wersji, z uzasadnieniem każdej zmiany. Przeczytaj, gdy chcesz zobaczyć, jak zasada wygląda w praktyce.

Skrypty:
- `scripts/check_page.js`: Playwright, zrzuty 360×640, 390×844 i 1440×900, błędy konsoli, poziome przewijanie, szerokość quizu na każdym kroku.
- `scripts/build_single_html.py`: składa stronę w jeden plik HTML (CSS, JS i obrazy w środku) do wysłania klientowi.

---

## Etap 0. Wejście: brief, research, identyfikacja

Zanim napiszesz linijkę kodu, zbierz i przeczytaj:
- **brief firmy:** oferta, czego firma NIE robi, przewagi, segmenty, dozwolone liczby, czerwone linie (np. bez cen, bez presji czasu);
- **research:** jak konkurencja i branża budują takie strony, dane o formularzach wieloetapowych, wymagania Google Ads wobec stron z quizem (strona musi mieć treść poza quizem, dane firmy, politykę prywatności);
- **identyfikację wizualną:** kolory, fonty, key visual;
- **opinie klientów:** język klienta, imiona pracowników, konkretne historie (np. „Wigilia, godzina 22”). To najcenniejszy materiał na copy.

Gdy research i brief się różnią, **wygrywa brief**. Rozbieżności, których nie umiesz rozstrzygnąć, zapisz w README na liście „Do potwierdzenia przed publikacją”, nie zgaduj.

**Nie wymyślaj faktów.** Liczby, realizacje, opinie i statusy (np. „Autoryzowany Serwis”) bierz tylko ze źródeł. Gdy nie możesz czegoś sprawdzić (np. domena firmy jest niedostępna z sesji), napisz sekcję bez tej liczby, zostaw komentarz `TODO` w HTML, dopisz punkt do README i poproś użytkownika o tekst źródła. Wymyślona realizacja może być tylko tymczasowym szablonem, wyraźnie oznaczonym i opisanym w README jako do podmiany.

## Etap 1. Strategia: jeden odbiorca, jedna obietnica, jeden cel

- **Cel konwersji to kwalifikowany lead**, nie zakup. Główna miara: koszt kwalifikowanego leada (CPQL), osobno dla każdego kanału. Liczba wysłanych formularzy jest tylko miarą pośrednią.
- **Jeden główny odbiorca.** Wybierz segment, do którego strona mówi (u nas: osoba, która buduje dom). Pozostałe segmenty dostają dostęp do swoich ścieżek (link „Chodzi o istniejący dom”), ale nie dzielą z nim nagłówka. Warianty nagłówka pod różne reklamy (`?v=`) kuszą, ale bez ruchu do testów rozmywają przekaz i mnożą pracę. Zacznij od jednej wersji.
- **Jedna obietnica w nagłówku, a dowód zaraz pod nim.** Obietnica bez dowodu to slogan.
- **Obietnica musi być uczciwa co do tego, co klient dostanie teraz.** Jeśli po quizie nie ma wyniku ani ceny, żaden przycisk nie może tego sugerować („Zacznij dobór” sugerował, że zobaczę moc). Rozdziel wprost: **teraz** rozmowa z doradcą, **po analizie** uzasadnienie i wycena.
- **Bez cen to świadoma decyzja, ale tematu nie ukrywaj.** W FAQ daj pytanie „Od czego zależy cena…?” z odpowiedzią bez kwot. Test ceny zapisz jako osobny test A/B na później.
- **Porównanie ze starą stroną 1:1.** Jeśli nowa strona ma się zmierzyć ze starą w tych samych reklamach, nie dokładaj tarcia, którego stara nie miała. U nas wyłączyliśmy kod pocztowy i zastąpiliśmy go jednym kafelkiem „Wielkopolska / Inne”, który niczego nie filtruje.
- **Jedna nazwa akcji w całej stronie.** Każdy przycisk otwierający pytania ma ten sam tekst (u nas „Umów rozmowę o doborze”), a przycisk wysyłki osobny, w pierwszej osobie („Proszę o telefon”). Każda nowa nazwa każe klientowi się zastanowić, czy to coś innego.
- **Jeden numer telefonu**, w prawym górnym rogu, w finale i w przyklejonym pasku na telefonie. Strona bez menu, z `noindex`, jeśli nie ma konkurować w SEO z inną stroną firmy.

## Etap 2. Hero: pytanie, odpowiedź, argument, pierwsze pytanie quizu

Podział ról: **hero mówi, dlaczego warto; quiz zadaje pytanie; ekran kontaktu mówi, kto zadzwoni i o czym porozmawiacie.** Gdy te trzy rzeczy próbują zmieścić się w jednym miejscu, żadna nie działa.

**Nagłówek** to pytanie, które klient zadaje sobie sam, plus odpowiedź-obietnica:
> Jakiej mocy pompy ciepła potrzebuje Twój dom?
> Policzymy to i pokażemy dlaczego.

- Ma być zrozumiały dla kogoś, kto nie pamięta reklamy (dlatego „pompy **ciepła**”, a nie samo „pompy”).
- **Bez nadtytułu** („Daikin · Poznań i okolice do 150 km” nad nagłówkiem). To typowy wzór stron generowanych przez AI.

**Pod nagłówkiem najwyżej dwie krótkie linie:**
1. Co właściwie znaczy obietnica. Pogrubione, 18 px, interlinia ok. 1,4: **„Moc dobieramy z projektu, nie z samego metrażu.”**
2. Dlaczego wy i gdzie. Zwykły krój, 16 px: „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.”

Bez drugiego kolorowego wyróżnienia: kolor akcentu ma już odpowiedź w nagłówku.

**Hierarchia typografii** (żeby wzrok nie skakał od razu do koloru):
- pytanie duże i jasne, `text-wrap: balance` na jego `span`, zamiast łamania przez `<br>` (na innych szerokościach `<br>` psuje układ);
- odpowiedź w kolorze akcentu jako osobny blok, ok. **85%** wielkości pytania, ok. 6 px odstępu nad nią;
- argument pod nagłówkiem nigdy poniżej 16 px, także na małych telefonach. Usuń reguły, które zmniejszają go do 14 px przy wąskim ekranie: to Twój argument sprzedażowy, a nie przypis.
- Nie powiększaj całego hero. Większy ma być tylko argument.

**Quiz w hero, od razu z odpowiedziami.** Bez przycisku „Zacznij”, skoro można od razu kliknąć odpowiedź.

**Kolejność na telefonie:** nagłówek → dwie linie → pierwsze pytanie z odpowiedziami → karta z dowodem. Na desktopie karta z dowodem stoi obok quizu. **Jeden konkretny przykład zamiast czterech równorzędnych statystyk** (u nas karta „Dlaczego 4 kW do domu 140 m²?” prowadząca do sekcji z przykładem).

**Kontrola:** na 360×640 musi być widać pytanie i wszystkie odpowiedzi pierwszego kroku (albo przynajmniej pierwszą, gdy jest ich dużo). Sprawdzaj to skryptem, nie na oko.

## Etap 3. Quiz zamiast formularza

Szczegóły, kod i payload: `references/quiz-i-kontakt.md`. Najważniejsze zasady:

- **Pierwsze pytanie łatwe i „o mnie”.** Przy stronie dla jednego segmentu zacznij od pytania tego segmentu („Na jakim etapie jest Twoja budowa?”) z małym linkiem dla pozostałych („Chodzi o istniejący dom”). Ogólne „Od czego zaczynamy?” zostaw dla ruchu mieszanego.
- **Pytanie, a pod nim od razu odpowiedzi.** Żadnego akapitu wyjaśnień między nimi. Linia zaufania („4,9★ w Google · 62+ opinii”) **pod** odpowiedziami, nie nad nimi.
- **Licznik „Krok 1 z N · ok. 2 min”.** N ma być prawdziwe dla ścieżki. Napisy typu „Kilka pytań” nic nie dodają.
- **Odpowiedzi różnią się pierwszymi słowami** („Buduję dom” / „Piec działa, ale chcę go wymienić” / „Piec się zepsuł, chcę pompę ciepła zamiast niego”). Ludzie skanują początki linii. Odpowiedź nazywa usługę, żeby odsiać osoby szukające czegoś innego (naprawy kotła).
- **Tylko pytania, które pomagają doradcy przygotować się do telefonu.** Resztę doradca zapyta w rozmowie (dodatki, budżet, pora kontaktu). Termin wyboru wykonawcy jest cenniejszy niż metraż.
- **Język ścieżki w pytaniach:** „Jaka powierzchnia domu będzie ogrzewana według projektu?”, a nie „Ile metrów ogrzewasz?”.
- **Na stronie nie pada słowo „quiz”.** Dla klienta to „pytania” albo „dobór”.
- **Szerokość quizu stała na każdym kroku.** Przy krótkich odpowiedziach kontener nie może się zwęzić (u nas zwężał się do połowy na kroku 6). Na telefonie `align-self: stretch` dla kontenera quizu.
- **Jedno kliknięcie = jedno przejście**, „Wstecz” bez utraty danych.
- **Liczą się tylko odpowiedzi z aktualnej ścieżki** (`activeAnswers()`). Po cofnięciu i zmianie ścieżki stare odpowiedzi nie mogą przeciekać do tekstu na ekranie, oceny leada ani zgłoszenia.
- **Przycisk w sekcji, który prowadzi do tej samej ścieżki, nie cofa klienta.** Gdy ktoś jest w połowie pytań i kliknie „Umów rozmowę o doborze” w sekcji niżej, przewiń do quizu i zostaw postęp.

## Etap 4. Ekran kontaktu: zmieniaj tekst, nie pola

- **Pola:** imię → telefon → e-mail (opcjonalnie). Bez pola „Kiedy dzwonić”, bez podpowiedzi pod polami, bez ramki z podsumowaniem odpowiedzi.
- **Nagłówek mówi, kto zadzwoni i w jakiej sprawie:** „Witold oddzwoni w sprawie Twojej budowy” (wymiana → „…wymiany pieca”, awaria → „…awarii pieca”). Imię doradcy w konfiguracji.
- **Pod nagłówkiem jedno zdanie o tym, co omówicie w rozmowie**, dobrane z tabeli reguł. Jedno trafne zdanie buduje więcej zaufania niż streszczenie całego quizu.
- **Zasada wyboru zdania:** najpierw aktualna ścieżka klienta, potem pierwszy pasujący wiersz tabeli, zawsze jeden komunikat. Ta sama zasada dla nagłówka. W kodzie: uporządkowana tablica reguł, pierwsza pasująca wygrywa, na końcu zdanie ogólne.
- **„Nie wiem” to nie „nie”.** Brak decyzji nie jest deklaracją braku (np. podłogówki). Dla „nie wiem” użyj zdania ogólnego dla danego etapu. Odpowiedzi łączone („podłogówka i grzejniki”) liczą się jako każda z cech.
- **Tabelę reguł daj doradcy do zatwierdzenia** z jednym pytaniem: „Czy to faktycznie omówisz podczas pierwszego telefonu?” (wzór: `docs/kontakt-zdania.md` w projekcie).
- **Testuj pary „odpowiedzi → oczekiwane zdanie”**, a nie samo przejście quizu. Zwłaszcza przypadki graniczne i cofnięcie ze zmianą ścieżki.
- **Zgoda:** jedna, widoczna, niezaznaczona, wymagana, nad przyciskiem, z linkiem do polityki prywatności. Bez zgody formularz się nie wysyła, bo bez niej nikt nie może oddzwonić. Zgód marketingowych nie zbieraj, jeśli nie są potrzebne.
- **CTA w pierwszej osobie, o tym, co się stanie:** „Proszę o telefon”.
- **Nie obiecuj rzeczy, których nie robisz** („Wyślemy podsumowanie na e-mail”, gdy nic nie wysyłacie). Rozczarowanie zaraz po zostawieniu numeru kosztuje najwięcej zaufania.
- **Pilna ścieżka:** nad formularzem duży przycisk telefonu („Pilne? Zadzwoń: …”). Telefon jest tu pełnoprawną konwersją.

## Etap 5. Sekcje pod hero: od obietnicy do „czy do mnie dojadą?”

Kolejność, która u nas wygrała, i dlaczego:

| # | Sekcja | Po co |
|---|---|---|
| 1 | **Dowód obietnicy z nagłówka:** jeden prawdziwy przykład | Kto pominie quiz, od razu dostaje dowód. U nas: „Dlaczego w tym domu zaproponowaliśmy pompę 4 kW?” |
| 2 | **Czego się spodziewać:** 3 kroki od pierwszej rozmowy do wyceny | Przykład pokazuje, jak firma myśli; ta sekcja mówi klientowi, co się stanie po zostawieniu numeru |
| 3 | **Kto to zrobi i kto potem serwisuje:** zdjęcie ekipy, krótko o właścicielu, obok jedna konkretna opinia o pomocy po montażu, kafelki serwisu | Jedna historia („Wigilia, godzina 22, jeden telefon…”) przekonuje bardziej niż trzy ogólne rekomendacje w osobnej sekcji |
| 4 | **FAQ dla głównego odbiorcy** | Na górze jego decyzje: kiedy się odezwać, co przygotować, od czego zależy cena, co ustalić przed kolejnym etapem prac. Dotacja jako jedno pytanie, nie osobna sekcja. Inne segmenty: jedno zdanie „Wymieniasz piec? Zadzwoń” |
| 5 | **Finał:** zaproszenie, telefon, jedno zdanie o zasięgu i mapa | Na końcu klient potrzebuje odpowiedzi „czy do mnie dojadą?”, nie liczb B2B |

**Sekcja z przykładem (case study):**
- **Nagłówek opowiada historię konkretnej decyzji, nie daje porady dla metrażu.** „Dlaczego **w tym domu** zaproponowaliśmy pompę 4 kW?”, a nie „Dlaczego do domu 140 m²…”. Właściciel domu 300 m² czyta wtedy, jak firma myśli, a nie poradę, która go nie dotyczy. Nie dopisuj zastrzeżenia „to tylko przykład”.
- **Nagłówek musi być zrozumiały bez etykiety nad nim.** Etykieta: kategoria w ciemnym kolorze, miejsce na szaro („**Przykład doboru** · Tarnowo Podgórne”), bez podkreślenia, bo wygląda wtedy jak link.
- Pod nagłówkiem fakty o obiekcie i to, co zdecydowało („O wyborze pompy zdecydowało to, ile ciepła potrzebował budynek, a nie sam metraż.”).
- Dwie kolumny: **co sprawdziliśmy** i **jak uzasadniliśmy wybór**. Cytat z prawdziwym pytaniem klientów („Dlaczego pan mi do tego samego domu dał czwórkę, a ktoś inny ósemkę?”) i to, jak doradca odpowiada (obliczeniami; czasem mówi, że oferta konkurencji też ma sens). Na końcu przycisk i link do pełnego opisu.
- Zdjęcie z innej realizacji podpisz jako „inna realizacja”. Na telefonie zdjęcie pod tekstem.

**W każdej sekcji jeden przycisk, zawsze z tym samym tekstem.** Sąsiednie sekcje mają różne tło.

**Czego nie dawać:** osobnej sekcji z kartami segmentów pod hero (powtarza pierwsze pytanie quizu), siatki „obaw klientów” w cudzysłowach, paska czterech statystyk, sekcji dotacji z programami dla innych segmentów, liczb B2B na stronie dla klienta indywidualnego.

## Etap 6. Copy i dowody

Pełna lista z przykładami: `references/copy-bez-ai.md`. Najważniejsze:

- **Konkret zamiast deklaracji.** Nazwa miejscowości, moc, imię doradcy, godzina interwencji. Nie pisz o własnej szczerości („powiemy wprost”, „uczciwie”); pokaż ją faktem.
- **Usuwaj wzorce AI:** antytezy „X, nie Y” (zostaw 1–2 na stronę), trójki, nagłówki z puentą w kolorze w każdej sekcji, etykiety w foncie mono nad nagłówkami, „chipsy”, powtarzanie tego samego dowodu w każdej sekcji.
- **Każdy dowód w 1–2 miejscach.** Ocena Google przy pierwszym pytaniu i przy opinii, nie w czterech miejscach.
- **Liczby trafne, nie największe.** „350+ zamontowanych pomp ciepła” zamiast „1000+ instalacji”, które dotyczy całego OZE i na stronie o pompach myli.
- **Opinie pełnymi cytatami**, bez dopisanych nagłówków, z linkiem do wizytówki Google. Nie wymyślaj opinii ani autorów.
- **Pogrubiaj 1–2 kluczowe frazy w akapicie**, nie całe zdania. Ułatwia skanowanie.
- **Język klienta, nie branży:** „piec”, a nie „źródło ciepła”; „obliczenia zapotrzebowania na ciepło”, a nie „OZC”; „pompa Daikin, która grzeje wodą do 70°C”, a nie nazwa katalogowa.
- **Zastrzeżenia przy obietnicach:** „Reakcja w 24 h*” zawsze z przypisem o obszarze; dotacje „do X zł przy spełnieniu warunków”, ze stanem na dzień publikacji.
- **Prawdziwe zdjęcia** (ekipa, właściciel, realizacja, nawet z telefonu) są ważniejsze niż każda poprawka tekstu. Bez zdjęć z banków i bez generowanych przez AI.

## Etap 7. Design i czytelność

- Paleta i fonty z identyfikacji. Kolor akcentu w jednym, dwóch miejscach. Font mono tylko w quizie, pasku górnym i na mapie.
- `text-wrap: balance` w nagłówkach, gdy ostatnie słowo zostaje samo w linii („4 kW?”). `&nbsp;` w „4&nbsp;kW”, „140&nbsp;m²”.
- Karta nie może dotykać krawędzi innego elementu (np. koła portretu): albo wyraźnie na nim, albo z odstępem.
- Dwie kolumny o bardzo różnej wysokości wyglądają na błąd. Przenieś długą listę pod spód, na całą szerokość.
- Na telefonie przyklejony pasek z przyciskiem i telefonem, gdy quiz jest poza ekranem.
- Specyficzność CSS: sprawdzaj, czy ogólna reguła (np. kolor `strong` w ciemnej sekcji) nie psuje kafelka o jasnym tle.

## Etap 8. Pomiar, dane, prawo

Szczegóły i payload: `references/quiz-i-kontakt.md`.
- Zdarzenia w `dataLayer`: `quiz_start`, `quiz_step`, `generate_lead` (dopiero po odpowiedzi 2xx z endpointu), `lead_submit_error`, `phone_click` (każdy link `tel:`, także w quizie).
- `event_id` w zgłoszeniu i w zdarzeniach (deduplikacja CRM, Meta CAPI). Przy ponownej próbie ten sam `event_id`.
- **Pilność ≠ kwalifikacja ≠ ocena.** Osobne pola: `callback_priority` (jak szybko oddzwonić), `qualification_status` (czy w zasięgu), `lead_score`/`lead_grade` (dopasowanie). Awaria podnosi pilność, nie robi z leada kwalifikowanego. `score_version` przy każdej zmianie wag.
- UTM, `gclid`, `fbclid`, `fbp`, `fbc` w zgłoszeniu. Import etapów z CRM do Google Ads i Meta.
- Zgoda na kontakt z treścią, datą i stroną w zgłoszeniu. Kontakt na prośbę klienta: art. 6 ust. 1 lit. b RODO. Marketing wymaga osobnych zgód (PKE).
- Bez trwałej kopii danych kontaktowych w przeglądarce (poza trybem demo).

## Etap 9. Testy przed każdym oddaniem

Uruchom `scripts/check_page.js` i testy ścieżek. Sprawdź:
- 360×640, 390×844, 1440×900: brak poziomego przewijania, brak błędów konsoli, pierwsze pytanie z odpowiedziami widoczne na pierwszym ekranie telefonu;
- szerokość quizu taka sama na każdym kroku;
- każda ścieżka do wysłania, z cofnięciem i zmianą ścieżki; payload bez starych odpowiedzi;
- pary „odpowiedzi → nagłówek i zdanie na ekranie kontaktu” (test w repo, uruchamiany jedną komendą);
- przycisk w sekcji w połowie pytań nie cofa klienta;
- zgoda: bez niej formularz się nie wysyła;
- wszystkie linki `tel:` z tym samym numerem;
- plik jednoplikowy (`scripts/build_single_html.py`) otwarty przez `file://` działa tak samo.

Zrzuty ekranu oglądaj sam przed wysłaniem. Wiele błędów (zwężony quiz, osierocone słowo, nierówne kolumny) widać tylko na obrazie.

## Etap 10. Praca z użytkownikiem i dokumentacja

- **Podgląd po każdej rundzie:** artefakt (strona do kliknięcia) i jeden plik HTML do wysłania dalej. Gałąź w repo z opisowymi commitami.
- **README jako dziennik decyzji:** struktura strony z uzasadnieniem każdej sekcji, decyzje z datą i historią („nagłówek: wersja 1 → 2 → 3 i dlaczego”), czerwone linie z briefu, lista „Do potwierdzenia przed publikacją”, plan testów A/B, sposób pomiaru.
- **Uwagi z zewnętrznych audytów** (inny konsultant, inny model) wdrażaj, ale przepuść je przez wcześniejsze decyzje użytkownika. Jeśli audyt proponuje coś, co użytkownik już odrzucił (np. nadtytuł nad nagłówkiem, ceny), nie przywracaj tego po cichu: napisz, czego nie zrobiłeś i dlaczego.
- **Priorytet najpierw.** Gdy lista uwag jest długa, zrób najpierw to, co użytkownik nazwał priorytetem, i powiedz, co zostało.
- **Po każdej zmianie powiedz, co zrobiłeś, czego nie zrobiłeś i co wymaga potwierdzenia od firmy.** Fakty, których nie mogłeś sprawdzić, wymień z nazwy.

## Lista kontrolna przed oddaniem

- [ ] Nagłówek: pytanie klienta + obietnica; zrozumiały bez reklamy; bez nadtytułu.
- [ ] Pod nagłówkiem 2 linie: znaczenie obietnicy (bold, 18 px) i dlaczego wy/gdzie (16 px).
- [ ] Na 360×640 widać pierwsze pytanie i odpowiedzi.
- [ ] Dowód obietnicy w pierwszej sekcji pod hero, nagłówek o „tym domu/tym kliencie”.
- [ ] Jedna nazwa przycisku otwierającego pytania, jedna nazwa przycisku wysyłki.
- [ ] Żaden tekst nie obiecuje wyniku, ceny ani wysyłki, których nie ma.
- [ ] Ekran kontaktu: kto zadzwoni + jedno zdanie z tabeli reguł; tabela w `docs/` dla doradcy.
- [ ] Jedna widoczna zgoda nad przyciskiem.
- [ ] Każdy dowód w 1–2 miejscach; liczby trafne i ze źródła; opinie prawdziwe.
- [ ] `generate_lead` dopiero po 2xx; `event_id`; pilność, kwalifikacja i ocena w osobnych polach.
- [ ] Testy przechodzą; zrzuty obejrzane; plik HTML działa z dysku.
- [ ] README zaktualizowane: decyzje, „do potwierdzenia”, testy A/B.
