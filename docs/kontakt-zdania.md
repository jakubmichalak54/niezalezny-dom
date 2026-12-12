# Ekran kontaktu: co obiecujemy przed telefonem

**Pytanie do Witolda:** Czy to faktycznie omówisz podczas pierwszego telefonu?

Na ostatnim kroku quizu, nad polami formularza, klient widzi nagłówek i jedno zdanie. Oba zależą od tego, co zaznaczył.

**Zasada:** najpierw aktualna ścieżka klienta, potem pierwszy pasujący wiersz tabeli (od góry), zawsze jeden komunikat. Dotyczy to zdania i nagłówka. Po cofnięciu i zmianie odpowiedzi oba liczą się od nowa. Przykłady:
- wykończenie + podłogówka → zdanie o tym, co już gotowe, a nie o wylewkach;
- wymiana + częściowe ocieplenie + grzejniki → zdanie o ociepleniu;
- ktoś zaczął od budowy, a potem przeszedł na istniejący dom → ani nagłówek, ani zdanie nie mówią o budowie.

„Podłogówka i grzejniki” liczy się jako podłogówka. „Nie wiem” przy ogrzewaniu daje ogólne zdanie dla danego etapu budowy, bo brak decyzji to nie deklaracja, że podłogówki nie będzie.

| Klient zaznaczył | Nagłówek | Zdanie pod nagłówkiem | OK? |
|---|---|---|---|
| Budowa, etap: instalacje lub wykończenie (każda odpowiedź o ogrzewaniu) | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co jest już gotowe i co trzeba jeszcze uzgodnić przed montażem pompy. | |
| Budowa, etap: projekt, stan surowy otwarty albo zamknięty, ogrzewanie: podłogówka albo podłogówka i grzejniki | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać. | |
| Budowa, etap: projekt (pozostałe odpowiedzi o ogrzewaniu: grzejniki, nie wiem) | Witold oddzwoni w sprawie Twojej budowy | Witold podpowie, które części projektu przydadzą się do wyceny. Nie musisz ich teraz wysyłać. | |
| Budowa, etap: stan surowy otwarty albo zamknięty (pozostałe odpowiedzi o ogrzewaniu: grzejniki, nie wiem) | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co przygotować pod pompę na kolejnym etapie budowy. | |
| Wymiana działającego pieca, dom nieocieplony albo częściowo ocieplony (każda odpowiedź o ogrzewaniu) | Witold oddzwoni w sprawie wymiany pieca | Porozmawiacie o ociepleniu domu i o tym, co warto sprawdzić przed decyzją o wymianie pieca. | |
| Wymiana działającego pieca, grzejniki albo podłogówka i grzejniki (gdy nie pasuje wiersz wyżej) | Witold oddzwoni w sprawie wymiany pieca | Witold wyjaśni, jak ocenimy, czy Twoje obecne grzejniki nadają się do pracy z pompą ciepła. | |
| Awaria pieca | Witold oddzwoni w sprawie awarii pieca | Omówicie, co można zrobić po awarii i jaki termin wymiany wchodzi w grę. | |
| Żaden wiersz wyżej nie pasuje (np. wymiana w ocieplonym domu z samą podłogówką albo „nie wiem”) | Witold oddzwoni w sprawie wymiany pieca | Witold omówi z Tobą kolejne kroki i powie, czego potrzebujemy do wyceny. | |

Przy awarii nad formularzem zostaje duży przycisk „Pilne? Zadzwoń” z numerem firmy. Zdanie nie obiecuje terminu.

Metraż i termin wyboru wykonawcy nie trafiają do zdania. Witold ma je w zgłoszeniu i może o nie dopytać w rozmowie.

---

Dla programisty: teksty są w `assets/js/quiz.js`, w `contactTitle()` i w tablicy `CONTACT_RULES` (kolejność wierszy taka jak w tabeli; wygrywa pierwszy pasujący). Imię doradcy pochodzi z `advisorName` w `config.js`. Przy zmianie zdania zaktualizuj tę tabelę.
