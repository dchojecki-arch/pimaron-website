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
