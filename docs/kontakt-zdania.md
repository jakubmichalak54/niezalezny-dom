# Ekran kontaktu: co obiecujemy przed telefonem

**Pytanie do Witolda:** Czy to faktycznie omówisz podczas pierwszego telefonu?

Na ostatnim kroku quizu, nad polami formularza, klient widzi nagłówek i jedno zdanie. Oba zależą od tego, co zaznaczył. Liczą się aktualne odpowiedzi: jeśli ktoś cofnie się i zmieni odpowiedź, tekst zmienia się razem z nią.

| Klient zaznaczył | Nagłówek | Zdanie pod nagłówkiem | OK? |
|---|---|---|---|
| Budowa, etap: projekt, stan surowy otwarty albo zamknięty, ogrzewanie: podłogówka (albo podłogówka i grzejniki) | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać. | |
| Budowa, etap: projekt (bez podłogówki) | Witold oddzwoni w sprawie Twojej budowy | Witold podpowie, które części projektu przydadzą się do wyceny. Nie musisz ich teraz wysyłać. | |
| Budowa, etap: stan surowy otwarty albo zamknięty (bez podłogówki) | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co przygotować pod pompę na kolejnym etapie budowy. | |
| Budowa, etap: instalacje lub wykończenie | Witold oddzwoni w sprawie Twojej budowy | Omówicie, co jest już gotowe i co trzeba jeszcze uzgodnić przed montażem pompy. | |
| Wymiana działającego pieca, dom nieocieplony albo częściowo ocieplony | Witold oddzwoni w sprawie wymiany pieca | Porozmawiacie o ociepleniu domu i o tym, co warto sprawdzić przed decyzją o wymianie pieca. | |
| Wymiana działającego pieca, grzejniki (gdy nie pasuje wiersz wyżej) | Witold oddzwoni w sprawie wymiany pieca | Witold wyjaśni, jak sprawdzimy, czy obecne grzejniki sprawdzą się z pompą ciepła. | |
| Awaria pieca | Witold oddzwoni w sprawie awarii pieca | Omówicie, co można zrobić po awarii i jaki termin wymiany wchodzi w grę. | |
| Każda inna kombinacja, np. „nie wiem” | Witold oddzwoni w sprawie wymiany pieca (albo „Twojego domu”) | Witold omówi z Tobą kolejne kroki i powie, czego potrzebujemy do wyceny. | |

Przy awarii nad formularzem zostaje duży przycisk „Pilne? Zadzwoń” z numerem firmy. Zdanie nie obiecuje terminu.

Metraż i termin wyboru wykonawcy nie trafiają do zdania. Witold ma je w zgłoszeniu i może o nie dopytać w rozmowie.

---

Dla programisty: teksty są w `assets/js/quiz.js`, w funkcjach `contactTitle()` i `contactLine()`. Imię doradcy pochodzi z `advisorName` w `config.js`. Przy zmianie zdania zaktualizuj tę tabelę.
