# DESIGN – portal pracownika

## Koncepcja
Portal to przedsionek aplikacji ECP: pracownik przechodzi przez szklane drzwi do systemu, który wygląda tak samo. Dlatego portal nie dziedziczy porcelanowo-grafitowej szaty strony firmowej, tylko „stal i granat” z ECP PIMARON: chłodne stalowe tło, w którym powoli płynie światło i ciecz w błękitach marki, a na nim karty z matowego szkła.

- **Układ:** ekran logowania dzielony (hasło po lewej, karta po prawej, na telefonie w stos); „Twoje systemy” jako siatka kafelków pod jedną kartą główną.
- **Znak rozpoznawczy:** płynny horyzont. Trzy warstwy fal przy dolnej krawędzi przesuwają się w różnym tempie pod szkłem, więc karty wyglądają, jakby unosiły się nad powierzchnią.

## Tokeny (`src/components/portal/portal.css`, selektor `.portal`)
| Grupa | Tokeny |
| --- | --- |
| Tło | `--p-bg-top`, `--p-bg-bottom` |
| Tekst | `--p-text` (granat 216 64% 12%), `--p-muted`, `--p-link` |
| Akcent | `--p-accent`, `--p-accent-light`, `--p-accent-deep`; `--p-signal` tylko w tle |
| Granat | `--p-ink`, `--p-ink-soft`, `--p-on-ink`, `--p-on-ink-muted` |
| Stan | `--p-warning`, `--p-warning-ink`, `--p-ring` |
| Typografia | `--p-font-heading` (Archivo, szerokość 110%), `--p-font-body` (Figtree); skala `--p-step-display`, `-title`, `-tile`, `-body`, `-small` |
| Kształt | `--p-radius-card` 30px, `--p-radius-tile` 26px, `--p-radius-control` 16px, `--p-blur` 28px |
| Cień | `--p-shadow-glass`, `--p-shadow-ink` |
| Ruch | `--p-ease-out`, `--p-ease-spring`; `--p-dur-fast` 200ms, `--p-dur-base` 320ms, `--p-dur-enter` 720ms |

## Powierzchnie
- `.pg` jasne szkło: kafelki, pasek górny, karty stanów.
- `.pg-strong` mocniejsze szkło: karta logowania, formularz.
- `.pg-ink` granatowe szkło: jedna karta główna na ekranie.
- `.pg-inset` szkło wewnętrzne bez rozmycia: notka w karcie, etykieta.
- `.pg-chip` wyróżnik na granacie.

## Komponenty i stany
| Komponent | Domyślny | Hover | Focus-visible | Active | Disabled / ładowanie |
| --- | --- | --- | --- | --- | --- |
| `.portal-btn` (główny) | gradient akcentu | rozjaśnienie, głębszy cień | obrys 2px `--p-ring`, odstęp 3px | skala 0.97 | krycie 0.72, kursor wait, tekst „Przekierowuję…” |
| `.portal-btn-glass` (Wyloguj) | szkło wewnętrzne | jaśniejsze szkło | jak wyżej | skala 0.97 | – |
| `.portal-system` (kafelek) | jasne szkło | uniesienie 4px, światło pod kursorem, strzałka w górę-prawo | jak wyżej | skala 0.985 | szkielet `.portal-skeleton` |
| `.portal-link` | podkreślenie 35% | pełne podkreślenie | jak wyżej | – | – |
| `.portal-notice` | bursztynowe tło, ciemny bursztyn tekstu, `role="alert"` | – | – | – | – |

## Ruch
- Wejście: `.portal-rise`, przesunięcie 22px i krycie, kolejność przez `--i`.
- Tło: plamy 22–28 s, fale 26–46 s, tylko `transform`.
- Połysk na karcie logowania co 9 s.
- `prefers-reduced-motion`: brak animacji, treść widoczna od razu.

## Obrazy
Brak zdjęć. Tło jest rysowane w CSS i SVG. Ikony wyłącznie z `lucide-react`.
