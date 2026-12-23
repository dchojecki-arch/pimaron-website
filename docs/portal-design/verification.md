# Verification — portal pracownika (liquid glass) — 2026-12-23

| ID | Requirement | Verdict | Evidence |
|---|---|---|---|
| REQ-01 | Styl liquid glass | PASS | `portal.css` `.pg`, `.pg-strong`, `.pg-ink` (gradient szkła, obrys, połysk, `backdrop-filter: blur(28px) saturate(185%)`); zrzuty login-1440, dash-1440 |
| REQ-02 | Wzorowany na PIMARON ECP | PASS | Tokeny `--p-accent 221 83% 53%`, `--p-ink 216 64% 12%`, `--p-signal 194 80% 52%`, promienie 30/26px, przycisk gradientowy, Archivo + Figtree: wartości odczytane z `src/index.css` aplikacji ECP-PIMARON |
| REQ-03 | Logowanie, „Twoje systemy”, prośba o dostęp | PASS | `PortalLoginPage.tsx`, `PortalDashboardPage.tsx`, `PortalRequestAccessPage.tsx`; zrzuty login-*, dash-*, request |
| REQ-04 | Strona firmowa bez zmian wyglądu | PASS | Style w zakresie `.portal`; `git diff` nie dotyka `src/index.css`, `tailwind.config.js`, komponentów publicznych |
| REQ-05 | Działanie z etapu 1 bez zmian | PASS | `npm test` 29/29; brak zmian w `src/lib/portal*.ts` i `supabase/functions`; test 401 w przeglądarce wraca na logowanie z komunikatem (login-401) |
| REQ-06 | Żywe tło, tylko transform | PASS | `PortalBackdrop.tsx`; `@keyframes portal-drift`, `portal-flow` używają wyłącznie `transform` |
| REQ-07 | Jedna granatowa karta, reszta jasne szkło | PASS | `PortalDashboardPage.tsx`: jedna sekcja `.pg-ink`; zrzut dash-1440 |
| REQ-08 | Tokeny w jednym miejscu | PASS | Blok `.portal { --p-… }` w `portal.css`; wyjątki: biel `#fff` na przycisku i cztery urzędowe kolory znaku Microsoft |
| REQ-09 | Kontrast | PASS | Policzone: tekst/tło 14.9, wyciszony/tło 6.2, link/tło 7.3, biały na przycisku 5.2–6.7, tekst na granacie 12.5, wyciszony na granacie 8.3 (najjaśniejszy róg 4.4, tekst 17px), komunikat 6.7. Link w stopce logowania leży na ciemniejszych falach, dlatego ma kolor `--p-text` |
| REQ-10 | 1440, 1024, 768, 390 bez przewijania w poziomie | PASS | Skrypt Playwright: `scrollWidth > innerWidth` fałsz na 8 zrzutach; zrzuty obejrzane |
| REQ-11 | Ograniczony ruch | PASS | Przebieg z `reduced_motion=reduce`: 0 elementów `.portal-rise` z kryciem < 1; reguła `@media (prefers-reduced-motion: reduce)` |
| REQ-12 | Bez backdrop-filter | PASS | `@supports not (backdrop-filter…)`: tło `hsl(0 0% 100% / 0.92)` i pełny granat. Sprawdzone w kodzie, nie w przeglądarce bez tej funkcji |
| REQ-13 | Stany i cele dotykowe | PARTIAL | Stany w `portal.css` (hover, focus-visible, active, disabled). Przyciski 44–52px, link „Poproś o dostęp” 41px wysokości pola. Istniejący przełącznik języka ma 38–40px (komponent wspólny ze stroną, niezmieniany) |
| REQ-14 | Fonty lokalne, swap | PASS | `@fontsource-variable/archivo`, `@fontsource-variable/figtree`; w `dist/assets` pliki woff2; `font-display:swap` w zbudowanym CSS |
| REQ-15 | Strony publiczne bez kodu Microsoft; build, lint, testy | PASS | Build OK; plik startowy nie zawiera konstruktora `PublicClientApplication(`; lint 0 błędów; 29 testów |
| REQ-16 | PL, EN, DE | PASS | `src/i18n/locales/{pl,en,de}/portal.ts` klucze `login.headline`, `dashboard.hint`; zrzut dash-768 (DE) |

## Unrequested content
- None found. Brak zdjęć, opinii i liczb. Dane na zrzutach (Jan Kowalski, adresy example) to dane testowe poza kodem.

## Self-check summary
- audit_static: not run. Sprawdza gotowe pliki HTML, a strony portalu celowo nie są prerenderowane.
- browser_qa: not run jako skrypt (wymaga logowania). Zastąpione własnym przebiegiem Playwright: 4 szerokości × 2 ekrany, ograniczony ruch, stany błędu, braku dostępów i 401; 0 błędów konsoli.
- Juror rubric: Concept 4, Typography 4, Composition 4, Color 5, Imagery 4, Motion 4, Content 4, Craft 4 (avg 4.1).
- Not run: logowanie prawdziwym kontem Microsoft; Safari i Firefox; przeglądarka bez `backdrop-filter`; pomiar LCP/CLS.
