# Przykład: landing niezaleznydom.pl (pompy ciepła Daikin, Poznań), grudzień 2026

Cała droga od pierwszej wersji do wersji gotowej do testów. Każdy krok: co było, co się zmieniło i dlaczego. Czytaj, żeby zobaczyć zasady ze SKILL.md w działaniu, oraz żeby nie powtarzać błędów z wczesnych wersji.

## Kontekst

- Firma: wykonawca pomp ciepła wyłącznie Daikin, Poznań i ok. 150 km. Projekt, dobór z obliczeń, montaż własną ekipą, serwis. Ok. 10% drożej niż konkurencja; nie konkuruje ceną.
- Klient: kupuje raz na 15–20 lat, drogo, bez kompetencji do oceny oferty. Waluta: zmniejszenie ryzyka błędu.
- Cel: kwalifikowany lead do rozmowy z doradcą (Witold). Ruch z Google Ads i Meta Ads.
- Wejście: brief firmy (segmenty, przewagi, dozwolone liczby, czerwone linie, analiza 42 opinii), research o landingach z quizem, identyfikacja wizualna.

## Wersja 1: wszystko dla wszystkich

Jedna strona z wariantami nagłówka pod reklamy (`?v=awaria`, `modernizacja`, `budowa`, `daikin`), quiz z pytaniem o sytuację i kodem pocztowym jako 2. pytaniem, ocena leada A/B/C, sekcje: karty segmentów, obawy klientów, Igor, dobór, opinie, serwis, dotacje, FAQ (16 pytań), finał z mapą.

**Co wyszło w audycie UX/CRO:**
- Sama awaria dawała ocenę A nawet z Kołobrzegu → rozdzielono pilność, kwalifikację i ocenę na trzy pola.
- Podwójne kliknięcie kafelka pomijało krok → jedno przejście na pytanie.
- Licznik „Krok 1 z 8” dla wszystkich, choć awaria ma 5 kroków → N liczone dla ścieżki.
- Kafelek „Piec się zepsuł” ściągał osoby szukające naprawy kotła → odpowiedź nazywa usługę („chcę pompę ciepła zamiast niego”).
- `phone_click` nie obejmował przycisku telefonu w quizie → pomiar każdego `tel:`.
- `generate_lead` przed potwierdzeniem przyjęcia → dopiero po 2xx, z `event_id`.

## Wersja 2: decyzja o głównym odbiorcy

Raport „Pompy ciepła do nowych domów”: inwestor z reklamy o nowym domu widział najpierw dwa kafelki o wymianie pieca i na końcu zapowiedź oględzin instalacji, której jeszcze nie ma. Każdy element osobno był sensowny, razem mówiły „firma od starych domów”.
→ Główny odbiorca: osoba, która buduje dom. Pytania w języku budowy („według projektu”, „Kiedy chcesz wybrać wykonawcę ogrzewania?”), FAQ zaczyna się od jego decyzji, dotacja dla nowych domów pierwsza.

**Test 1:1 ze starą stroną:** kod pocztowy może obniżać konwersję, a użytkownik chce porównać wyniki z obecnym landingiem w tych samych reklamach → kod wyłączony, zamiast niego kafelek „Wielkopolska / Inne” bez filtra.

## Wersja 3: strona przestaje wyglądać jak AI

Analiza „co zdradza AI” (pełna lista w `copy-bez-ai.md`): brak zdjęć, nagłówki z zieloną puentą, kilkanaście antytez „X, nie Y”, trójki, deklaracje szczerości, siatka wymyślonych obaw, etykiety w foncie mono nad każdym nagłówkiem, te same dowody 4×.
→ Proste, różne nagłówki; akcent tylko w hero; usunięte etykiety, nadtytuł nad H1 i font mono; obawy przeniesione do FAQ; każdy dowód 1–2 razy.
→ Zdjęcia od firmy: portret Igora, jednostka wewnętrzna, logo, potem ekipa i podpis. Zdjęcie montera od producenta **nie** zostało użyte (sugerowałoby, że to nasz pracownik).
→ Drobne poprawki z podglądu: karta z cytatem dotykała okręgu portretu (albo nachodzi, albo odstęp), dwie zgody zamienione na jedną widoczną.

## Wersja 4: Krug

- Pierwszy ekran nie mówił, gdzie działa firma (po usunięciu nadtytułu) → lokalność w linii pod nagłówkiem.
- Sześć nazw jednej akcji → wszędzie „Umów rozmowę o doborze”.
- „Wyślemy podsumowanie na e-mail”, choć nic nie wysyłamy → usunięte; po formularzu oddzwania Witold.
- Cena ukryta → pytanie w FAQ „Od czego zależy cena?” bez kwot (ceny na razie nie pokazujemy; test później).
- „Quiz”, „OZC”, nazwy katalogowe → język klienta.
- Pole „Kiedy dzwonić”, podpowiedzi pod polami → usunięte.

## Wersja 5: powód do rozmowy przed pierwszym pytaniem

Uwaga: na telefonie strona prosiła o pierwszą odpowiedź, zanim dała powód, żeby rozmawiać właśnie z tą firmą. Kolejność mobilna była: nagłówek → quiz → liczby → argument.
→ Kolejność na telefonie: nagłówek → krótkie uzasadnienie → pierwsze pytanie → karta z przykładem.
→ Najlepszy dowód firma już miała: artykuł o doborze pompy 4 kW do domu 140 m² w Tarnowie Podgórnym i pytanie klientów „Dlaczego pan mi do tego samego domu dał czwórkę, a ktoś inny ósemkę?”. Zastąpił wymyśloną realizację.
→ „Zacznij dobór” sugerował wynik po quizie → „Umów rozmowę o doborze”; teraz rozmowa, po analizie wycena.
→ „1000+ instalacji” (całe OZE) → „350+ pomp ciepła”.
→ Kwota z artykułu (41 000 zł) świadomie pominięta: na razie bez cen.

## Wersja 6: hero dopracowane

Nagłówek po trzech wersjach:
1. „Budujesz dom? Dobierzemy pompę ciepła do Twojego projektu.” (mówi, co firma robi; „dobór” obiecuje każdy)
2. „Jakiej mocy pompy potrzebuje Twój dom? Policzymy to i pokażemy dlaczego.” (powód do rozmowy: nie bierzesz mocy na wiarę)
3. To samo z „pompy **ciepła**”, żeby było zrozumiałe bez reklamy.

Pod nagłówkiem dwie linie zamiast akapitu: **„Moc dobieramy z projektu, nie z samego metrażu.”** (co znaczy obietnica) i „W Poznaniu i okolicach sami montujemy i serwisujemy pompy.” (dlaczego wy). Z pierwszego kroku quizu usunięty akapit o Witoldzie; „Krok 1 z N · ok. 2 min” na górze; opinie pod odpowiedziami.

Hierarchia: „Twój dom?” zostawało samo w linii, zielona odpowiedź ważyła tyle co pytanie, a argument wyglądał jak przypis → `text-wrap: balance`, odpowiedź 85% i 6 px odstępu, argument 18 px bold, drugie zdanie 16 px, usunięta reguła zmniejszająca oba do 14 px na wąskich ekranach.

Jedna wersja strony: warianty `?v=` usunięte, quiz startuje od „Na jakim etapie jest Twoja budowa?” z linkiem „Chodzi o istniejący dom”. Na kroku 6 quiz zwężał się do połowy (krótkie odpowiedzi) → `align-self: stretch`, stała szerokość zmierzona skryptem na każdym kroku.

## Wersja 7: ekran kontaktu

Przed: „Gotowe. Jak się z Tobą skontaktować?”, beżowa ramka z podsumowaniem, dopiski pod polami, „Chcę porozmawiać o doborze”.
Po: nagłówek „Witold oddzwoni w sprawie Twojej budowy”, jedno zdanie z tabeli reguł („Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać.”), te same pola, zgoda nad przyciskiem, „Proszę o telefon”.

Doprecyzowania, które zamieniły listę warunków w zasadę:
- liczy się aktualna odpowiedź, nie reklama wejściowa; po cofnięciu tekst liczy się od nowa;
- „Podłogówka i grzejniki” liczy się jako podłogówka; „Nie wiem” daje ogólne zdanie dla etapu, bo brak decyzji nie jest deklaracją;
- **najpierw aktualna ścieżka, potem pierwszy pasujący wiersz, zawsze jeden komunikat** (wykończenie + podłogówka → „co już gotowe”, nie „przed wylewkami”; częściowe ocieplenie + grzejniki → ocieplenie);
- testowane pary „odpowiedzi → zdanie” (20 przypadków), tabela dla Witolda z pytaniem „Czy to faktycznie omówisz?”.

## Wersja 8: sekcje pod hero

Przed: karty „Budowa / wymiana / awaria” (powtarzały pierwsze pytanie quizu), Igor, „Jak liczymy moc”, Tarnowo, trzy opinie, serwis, dotacje (4 programy), FAQ (13), finał z liczbami B2B.
Po:
1. Tarnowo od razu pod hero: kto ominie quiz, dostaje dowód obietnicy z nagłówka. Co sprawdziliśmy w projekcie, jak uzasadniliśmy model, pytanie „czwórka czy ósemka?”, przycisk.
2. „Od pierwszej rozmowy do wyceny”: rozmowa z Witoldem → analiza projektu → wycena z uzasadnieniem doboru.
3. „Kto montuje pompę i kto ją potem serwisuje?”: zdjęcie ekipy, krótko o Igorze, obok opinia z Wigilii, pod spodem kafelki serwisu.
4. FAQ dla budującego (10), dotacja Moje Ciepło jako pytanie; inne segmenty: „Wymieniasz piec? Zadzwoń”.
5. Finał: zaproszenie, telefon, jedno zdanie o zasięgu; bez liczb B2B (nie odpowiadają na „czy do mnie dojadą?”).
Przy okazji: przycisk w sekcji cofał klienta do 1. pytania w połowie quizu → przy tej samej ścieżce tylko przewija.

Ostatni szlif nagłówka przykładu: „Dlaczego do domu 140 m²…” → **„Dlaczego w tym domu zaproponowaliśmy pompę 4 kW?”**. Właściciel 300 m² czyta historię decyzji, nie poradę dla metrażu. Etykieta „**Przykład doboru** · Tarnowo Podgórne”: kategoria ciemna, miejsce szare, bez podkreślenia.

## Czego się nauczyliśmy (skrót)

- Najpierw decyzja o odbiorcy, potem copy. Bez niej każdy element jest „trochę dla wszystkich”.
- Obietnica w nagłówku + dowód pod nim + uczciwa zapowiedź, co się stanie teraz.
- Formularz mówi, kto zadzwoni i o czym; jedno zdanie, liczone z aktualnych odpowiedzi według uporządkowanych reguł.
- Prawdziwy przykład i prawdziwa opinia w odpowiednim miejscu biją statystyki i ogólne rekomendacje.
- Strona wygląda na AI przez wzorce (antytezy, puenty, etykiety, powtórzenia, brak zdjęć), a nie przez pojedyncze słowa.
- Każdą regułę zachowania sprawdzaj testem, każdy układ zrzutem ekranu na 360×640.
- Decyzje i ich powody zapisuj w README; uwagi z audytów przepuszczaj przez wcześniejsze decyzje użytkownika.
