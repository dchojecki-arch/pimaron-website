# PIMARON – zmiany względem eksportu z Bolt (13.12.2026)

## Nowe pliki
- public/images/*.webp – własne zdjęcia (hero, filary, sortowanie, rework, wsparcie produkcji, PIMARON Quality)
- src/components/layout/AmbientFx.tsx – pasek postępu przewijania, ziarno, poświata kursora

## Zmienione pliki
- src/config/images.ts – ścieżki do nowych zdjęć (w tym portal klienta)
- src/index.css – nowe animacje wejść, tła sekcji, efekty przycisków i kart
- src/components/common/Button.tsx – odblask, uniesienie i fala po kliknięciu
- src/components/layout/MainLayout.tsx – podpięcie AmbientFx
- src/components/home/Hero.tsx – smuga światła, siatka, wskaźnik przewijania
- src/components/services/ServiceHero.tsx, src/components/quality/QualityHero.tsx – smuga światła i siatka
- src/components/home/Introduction.tsx – usunięta pozioma linia na zdjęciu

# Szybkość i SEO (14.12.2026)

## Treść stron w HTML (prerender)
- src/entry-server.tsx – renderowanie stron przy budowaniu (bez nowych zależności)
- scripts/seoStaticPages.ts – każda publiczna strona (57 = 19 stron × 3 języki) dostaje pełną treść w HTML, zapisaną jako /ścieżka/index.html i /ścieżka.html; błąd prerenderu nigdy nie przerywa budowania
- src/main.tsx – przeglądarka „podpina się” pod gotowy HTML (hydrateRoot) zamiast rysować stronę od zera
- src/App.tsx – wspólna powłoka aplikacji dla przeglądarki i prerenderu

## Obrazy
- public/images/*-480/-640/-800/-1024/-1200/-1440.webp – mniejsze kopie zdjęć; komponenty mają srcset/sizes (src/config/images.ts: srcSetFor)
- public/brand/pimaron-200.webp, pimaron-400.webp – logo 10 KB zamiast PNG 70 KB
- public/images/og-pl.jpg, og-en.jpg, og-de.jpg – własne obrazy do udostępniania (1200×630) zamiast zdjęcia z Pexels

## Stabilność układu (CLS)
- src/index.css – smuga światła w hero animowana przez transform (animacja `left` liczyła się jako ciągłe przesunięcie układu)
- src/app/LangRoutes.tsx – blok ładowania podstrony ma wysokość ekranu, stopka nie „skacze”

## Czcionki
- src/index.css, tailwind.config.js – fonty zastępcze dopasowane metrycznie do Inter i Manrope
- src/main.tsx – IBM Plex Mono tylko w jednej grubości (400)

## SEO
- index.html – „/” przekierowuje do wersji językowej od razu, przed pobraniem JavaScriptu
- src/lib/seoHead.ts – logo i obraz w danych strukturalnych, og:image per język z wymiarami
- src/config/seo.ts – data `contentLastUpdated` trafia do sitemap.xml jako lastmod (aktualizować przy zmianie treści)

# Portal pracownika – etap 1 (grudzień 2026)

## Co się zmieniło
- „Portal Klienta” w menu i stopce to teraz „Portal pracownika” (`/pl/portal/login`). Logowanie wyłącznie kontem Microsoft 365; formularz z hasłem i strona „Resetowanie hasła” usunięte.
- Po zalogowaniu strona „Twoje systemy” (`/pl/portal/dashboard`) pokazuje kafelki ECP PIMARON, ECP EXACT i PIMARON HR zależnie od grup pracownika w Microsoft 365.
- Portal pozostaje wyłączony, dopóki nie są ustawione `VITE_ENTRA_TENANT_ID` i `VITE_ENTRA_CLIENT_ID`. Instrukcja: `docs/portal-konfiguracja.md`.

## Nowe pliki
- supabase/functions/portal-systems/ – funkcja serwerowa: sprawdza token Microsoft i zwraca systemy dozwolone dla pracownika (index.ts, verifyToken.ts, systems.ts + testy)
- src/lib/portalAuth.ts – logowanie Microsoft (biblioteka ładowana dopiero w portalu, nie obciąża stron publicznych)
- src/lib/portalApi.ts, src/lib/portalToken.ts – zapytanie o listę systemów, kontrola ważności sesji (+ testy)
- src/components/portal/SystemTile.tsx – kafelek systemu
- docs/portal-konfiguracja.md – ustawienia Microsoft Entra, sekrety i lista odbioru
- docs/superpowers/plans/2026-12-23-portal-pracownika-etap-1.md – plan wykonania
- .env.example – lista zmiennych środowiskowych

## Zmienione pliki
- src/components/portal/LoginForm.tsx, AuthenticatedRoute.tsx, SecurityNotice.tsx; src/pages/portal/PortalLoginPage.tsx, PortalDashboardPage.tsx
- src/config/site.ts (`portalAuth`, `portalAuthEnabled` zamiast `clientPortalAuthEnabled`), routes.ts, seo.ts; src/types/routes.ts; src/app/LangRoutes.tsx; src/vite-env.d.ts
- src/i18n/locales/{pl,en,de}/portal.ts i common.ts
- supabase/config.toml, vite.config.ts
- package.json – nowe: `@azure/msal-browser`; do testów: `vitest`, `jose`; polecenie `npm test`

## Usunięte pliki
- src/components/portal/PasswordField.tsx, src/pages/portal/PortalForgotPasswordPage.tsx
- trasy `/portal/przypomnienie-hasla`, `/portal/projekty`, `/portal/raporty`, `/portal/dokumenty`, `/portal/profil` (wszystkie pokazywały ten sam pusty pulpit)

# Portal pracownika – wygląd liquid glass (grudzień 2026)

Portal dostał szatę aplikacji ECP PIMARON („stal i granat”): żywe tło z plam światła i fal, karty z matowego szkła, granatowa karta główna, fonty Archivo i Figtree. Strona firmowa wygląda jak wcześniej. Działanie portalu bez zmian.

## Nowe pliki
- src/components/portal/portal.css – tokeny i komponenty szkła (wszystko w zakresie `.portal`)
- src/components/portal/PortalBackdrop.tsx – tło: plamy światła i fale
- src/hooks/usePointerLight.ts – światło pod kursorem na kafelkach
- docs/portal-design/ – brief, DESIGN.md, weryfikacja

## Zmienione pliki
- src/components/portal/PortalLayout.tsx, LoginForm.tsx, SecurityNotice.tsx, SystemTile.tsx
- src/pages/portal/PortalLoginPage.tsx, PortalDashboardPage.tsx, PortalRequestAccessPage.tsx
- src/i18n/locales/{pl,en,de}/portal.ts – nowe: `login.headline`, `dashboard.hint`; usunięte: `login.trust*`
- package.json – nowe: `@fontsource-variable/archivo`, `@fontsource-variable/figtree`

