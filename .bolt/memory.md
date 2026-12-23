# Project memory

## Product intent & audience

- PIMARON / Lewens Quality: B2B industrial quality-services corporate website (multilingual PL/DE/EN via i18next), React + Vite + TypeScript + Tailwind.
- Services: Resident Engineering, Quality Control, Production Outsourcing, Sorting & Containment, Rework, Production Support.
- Audience: OEM manufacturers, Tier 1 suppliers; formal B2B register.
- Trust facts: 20+ years, ISO 9001, OEM/Tier 1 experience, European markets.
- Staged delivery: Phase 01 (UI/UX, design system) done; Phase 02 (animations/interactions) fully closed — including previously skipped optional features; Phase 03 not started — do not begin it unprompted.

## Brand personality & voice

- Professional, technical, premium industrial; native-sounding copy in PL/DE/EN; locale-formatted numbers („2 847”, „1,23%”).
- No invented services, certificates, client data, or locations; demo data clearly labeled.
- Slogan: „Jakość, która utrzymuje produkcję w ruchu” (+ DE/EN equivalents).

## Visual design & UX direction

- Design system centralized in `tailwind.config.js` + `src/index.css`; motion tokens (timings, curves) there; shared CSS animations; no new animation libraries.
- Aesthetic: technical/editorial, asymmetric layouts, bento grids, connected diagram motifs.
- Header: services mega-menu from shared `src/config/serviceNav.ts`; compact on scroll (no layout shift); animated hamburger; active-link indicator; smooth open/close mobile menu with staggered links, Escape close, body scroll lock, auto-close on route change.
- Shared components (single source, no desktop/mobile DOM duplication): process timeline (horizontal fill desktop, vertical scroll fill mobile), operating model diagram (People—Process—Responsibility—Reporting, SVG stroke-dashoffset, vertical on mobile), detail image scan.
- Hero: staged entrance (line reveal, one-time subtle image zoom), primary CTA „Porozmawiajmy o projekcie”; subtle parallax on hero image (desktop only), dark overlays outside the moving layer to preserve text contrast.
- Magnetic effect: hero + final CTA label follows cursor max 4px; button itself doesn't move; mouse-only (off on touch).
- Service cards: equal height, no 3D tilt/height change on hover; cursor-follow spotlight only on hover-capable devices; image zoom + 4–6px arrow shift; focus-visible + touch handled.
- Dashboard: single consistent dataset across home and Quality pages (total 3420 / OK 3378 / NOK 42 ≈ 1,23%; per-shift + category breakdowns), all KPIs computed dynamically, no rounding inside the counter; shift + category filters, tooltips, replay button, escalation status; one-time sequenced animation; filter transitions 150–250 ms; exact demo-data notice in PL/DE/EN (same wording on both pages).
- Quality page: intro image reveal (scale-down + corner frames, ticked measurement line, checkpoint point), staggered benefit tiles and capability-list entrance.
- Automotive: one-time scan-line visual with technical frames and 5 interactive inspection hotspots (click/touch/keyboard); labeled illustrative.
- ISO card: single border-draw reveal, no pulsing; download only if file exists, else „Poproś o certyfikat”; hide empty fields.
- Buttons: unified arrow animation, hover/focus/disabled/loading states; page transitions 150–250 ms fade; preserve back/forward, deep links, anchors, scroll restoration (top on new page, restored on back).
- Motion rules: no scroll hijacking, no continuous simulations, no hover as sole info access; all effects disabled under `prefers-reduced-motion` (final values shown immediately); timers/counters/observers cleaned up on unmount and route change.

## Decisions, constraints & rationale

- Phase 02 leftovers now implemented: magnetic CTA effect, hero parallax (desktop-only, overlays static), quality image reveal, staggered benefit tiles, dashboard unified to home dataset (replaced old 2847/133 data).
- Fixed earlier: mobile menu closed instantly on open; missing scroll-to-top on route change; leaked counters/timers — cleanup added.
- No visual QA possible (no browser preview); console, mobile, rapid-scroll, PL/DE/EN, and reduced-motion behavior untested — especially the newly added effects.
- Market map still omitted (no confirmed locations).
- Pre-Phase-01 TS warnings outside changed files intentionally left; only fix warnings introduced by own changes.
- No fabricated certificate data; no client data without consent.
- Copy fixes from Phase 01 remain: Services PL closing text, DE „Qualitätsvertretung vor Ort”, Industries „sortowania i zabezpieczania partii”.
- Build passes; no new dependencies added.

- Performance/SEO pass (14.12.2026): pages are prerendered at build time (src/entry-server.tsx + scripts/seoStaticPages.ts) and hydrated in src/main.tsx. Keep render output identical between server and browser: no window/localStorage reads during render (only in effects). Local photos have resized copies (`-480.webp` etc.) wired through `srcSetFor` in src/config/images.ts; add copies (and .b64 in embedded-assets) for new local photos. Animate only transform/opacity (no left/top/width) to keep CLS at 0.
- Indexing stays off until the final domain is set (after New Year): then set VITE_SITE_URL and VITE_ALLOW_INDEXING=true on production only.

- Portal (Dec 2026, stage 1): `/{lang}/portal` is the **employee** portal, not a client portal. Sign-in is Microsoft 365 only (MSAL redirect flow in `src/lib/portalAuth.ts`, loaded with dynamic import so public pages never download it; never read window/sessionStorage during render). No portal passwords: do not re-add password, reset or registration forms. Tiles on `/{lang}/portal/dashboard` come from the Supabase Edge Function `portal-systems`, which verifies the Microsoft ID token and maps Entra security groups to systems from its secrets (`ENTRA_*`, `PORTAL_GROUP_*`, `PORTAL_URL_*`); the browser must never decide which systems to show. Portal is off unless `VITE_ENTRA_TENANT_ID` and `VITE_ENTRA_CLIENT_ID` are set. Setup and acceptance list: `docs/portal-konfiguracja.md`. Tests: `npm test` (vitest). Stages 2–4 (Microsoft sign-in inside ECP PIMARON, ECP EXACT, PIMARON HR on Base44) are not started.

- Portal look (Dec 2026): the employee portal deliberately does NOT use the site's porcelain/carbon system. It uses the ECP PIMARON liquid-glass system ("stal i granat"): tokens and classes live only in `src/components/portal/portal.css` under `.portal` (`.pg`, `.pg-strong`, `.pg-ink`, `.pg-inset`, `.portal-btn`, `.portal-system`), backdrop in `PortalBackdrop.tsx`, fonts Archivo + Figtree. Keep one `.pg-ink` card per screen, animate transform/opacity only, keep the reduced-motion and no-backdrop-filter fallbacks. Design notes: `docs/portal-design/DESIGN.md`. Do not apply this look to public pages unless asked.

## Open questions & assumptions

- Client must confirm DE/EN hero translations and the 9-item Automotive capability list.
- Broader page audit still pending: O nas, Kariera, Kontakt, Branże (Quality + service detail pages already audited).
- Certificate file still missing → contact CTA shown instead of download.
- Visual QA across viewports (320–2560, esp. 375/390/430/768/1024/1440/1920), all three languages, and reduced-motion pending client-side verification — now also covering the new magnetic/parallax/reveal effects.
- Phase 03 not started; awaiting client go-ahead.