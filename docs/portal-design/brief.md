# Brief – wygląd portalu pracownika (liquid glass)

## 1. Cel i główna akcja
Portal pracownika ma wyglądać jak część rodziny aplikacji PIMARON ECP. Główna akcja: zalogować się kontem Microsoft i otworzyć swój system.

## 2. Odbiorcy, ton, języki
Pracownicy PIMARON, na telefonie i komputerze. Ton rzeczowy. PL, EN, DE.

## 3. Rodzaj strony
`software`

## 4. Technologia
Istniejący projekt: Vite + React + TypeScript + Tailwind. Bez nowych bibliotek UI i animacji.

## 5. Ekrany
- `/{lang}/portal/login`: nagłówek, hasło i opis, karta logowania, karta „Jesteś klientem?”, powrót do strony.
- `/{lang}/portal/dashboard`: pasek górny, karta powitalna, kafelki systemów, stany (ładowanie, brak dostępów, błąd, zbyt wiele grup).
- `/{lang}/portal/zadostep`: istniejący formularz w nowej oprawie.

## 6. Zasoby
Jest: logo PIMARON, system wizualny ECP PIMARON („stal i granat”, `src/index.css` aplikacji ECP-PIMARON w Base44). Brak: nic.

## 7. Wymagania
- REQ-01: Portal jest w stylu liquid glass [user]
- REQ-02: Wygląd jest wzorowany na aplikacji PIMARON ECP: te same barwy, szkło, promienie, fonty Archivo i Figtree [user]
- REQ-03: Redesign obejmuje UI i UX portalu: logowanie, „Twoje systemy” i prośbę o dostęp [user]
- REQ-04: Zakres to tylko portal; publiczna strona firmowa nie zmienia wyglądu [inferred]
- REQ-05: Działanie portalu z etapu 1 pozostaje bez zmian (logowanie Microsoft, kafelki z serwera, nowe karty) [inferred]
- REQ-06: Żywe tło z plam światła i fal w barwach marki, animowane tylko przez transform [inferred]
- REQ-07: Jedna granatowa karta szklana na ekranie „Twoje systemy”, reszta jasne szkło, jak w ECP [inferred]
- REQ-08: Wszystkie wartości wyglądu są tokenami w jednym miejscu (`.portal` w `portal.css`) [standard]
- REQ-09: Kontrast tekstu co najmniej 4.5:1 (3:1 dla dużego tekstu) [standard]
- REQ-10: Układ poprawny przy 1440, 1024, 768 i 390 px, bez przewijania w poziomie [standard]
- REQ-11: Przy ograniczonym ruchu cała treść jest widoczna od razu, a tło stoi [standard]
- REQ-12: Bez `backdrop-filter` karty mają nieprzezroczyste tło i pozostają czytelne [standard]
- REQ-13: Każdy element interaktywny ma stan hover, focus-visible i active; cele dotykowe mają co najmniej 44 px [standard]
- REQ-14: Fonty ładują się z `font-display: swap`, z plików projektu, bez zewnętrznych serwerów [standard]
- REQ-15: Strony publiczne nie pobierają kodu logowania Microsoft; build, lint i testy przechodzą [standard]
- REQ-16: Teksty w PL, EN i DE [standard]

## 8. Założenia i pytania
- „Całkowicie” odczytane jako: cały portal. Jeśli chodziło o całą stronę pimaron.pl, to osobna, duża praca.
- Tryb ciemny z ECP pominięty: strona firmowa go nie ma.
