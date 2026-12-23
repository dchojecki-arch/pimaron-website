# Portal pracownika – etap 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An employee signs in with a Microsoft 365 account at `/{lang}/portal/login` and sees tiles only for the systems (ECP PIMARON, ECP EXACT, PIMARON HR) whose Entra security group they belong to.

**Architecture:** The browser signs in with MSAL (redirect flow, single tenant) and gets an ID token that carries the user's security-group ids. A new Supabase Edge Function `portal-systems` verifies that token's signature, issuer and audience, maps group ids to systems using server-side secrets, and returns the allowed tiles. The existing disabled "client portal" skeleton (`src/pages/portal`, `src/components/portal`) is reused: its login page gets the Microsoft button, its dashboard page becomes "Twoje systemy".

**Tech Stack:** Vite + React 18 + TypeScript + Tailwind, react-router 7, i18next (PL/EN/DE), Supabase Edge Functions (Deno), `@azure/msal-browser`, `jose`, `vitest` (new, dev only).

**Spec:** https://claude.ai/artifact/YRVTW13bwbTvbZ2Lxf8DNw ("Portal pracownika PIMARON – projekt"). Stage 1 only; Microsoft login inside the three Base44 systems is stages 2–4 and out of this plan.

## Global Constraints

- Login is Microsoft 365 only. No portal passwords are created, stored or typed. The old e-mail/password form is removed from the login page.
- The tile list is decided on the server from the verified token. The browser never decides which systems to show and never holds group-id-to-system mapping or system URLs for systems the user may not open.
- Accounts outside the PIMARON tenant get no session: the function answers 401 and the page shows the "konto spoza firmy" message.
- A user in none of the three groups sees the "brak dostępów" message with the contact address `office.s@pimaron.com`.
- Tiles open the system in a new tab (`target="_blank" rel="noopener noreferrer"`).
- Portal routes stay out of prerender and stay `noindex` (`PRIVATE_PREFIXES` in `scripts/seoStaticPages.ts` already covers `portal`; do not change it).
- Prerender safety (from `.bolt/memory.md`): no `window`/`sessionStorage` reads during render, only in effects. MSAL is loaded with a dynamic `import()` inside portal code only, so it never enters the public pages' bundle.
- Imports use the `@/` alias. Icons from `lucide-react` only. No UI libraries.
- All new copy exists in `src/i18n/locales/{pl,en,de}/portal.ts`. Polish is the source wording given in this plan; EN/DE are faithful translations.
- Every created or changed file gets its line in `FILES.md` updated to the exact byte size (`wc -c`), and the work is summarised in `ZMIANY.md` under a new heading `# Portal pracownika – etap 1 (grudzień 2026)`.
- System ids are exactly `ecpPimaron`, `ecpExact`, `hr`, in that display order.
- Work on branch `portal-pracownika-etap-1`. Do not push or open a PR until the owner asks.

## Review Focus

1. Token from another tenant or another app (wrong `iss`/`aud`), or a forged/expired one → 401, no tiles. (Task 2 tests.)
2. User in more than 200 groups: Entra omits `groups` and sends `_claim_names` instead → function answers `overage: true`, page shows "nie udało się odczytać uprawnień, skontaktuj się z administratorem", never an empty-access message. (Task 2 test, Task 5 UI.)
3. ID token expires while the dashboard is open (about 1 h) → the next load silently renews through MSAL; if that fails the user lands on the login page, not on an error screen. (Task 3.)
4. Function secrets missing or a system URL unset → that system is left out and the function logs which secret is missing; a fully unconfigured function answers 500 and the page shows a retry button. (Task 1 test for the partial case, Task 2 for the 500.)
5. Returning from Microsoft with an error (`access_denied`, user closed the consent) → login page shows a neutral "logowanie przerwane" message and the button again. (Task 4.)

---

### Task 1: Test runner and the group-to-system resolver

**Files:**
- Modify: `package.json` (add devDependencies `vitest`, `jose`; script `"test": "vitest run"`)
- Create: `supabase/functions/portal-systems/systems.ts`
- Test: `supabase/functions/portal-systems/systems.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type SystemId = 'ecpPimaron' | 'ecpExact' | 'hr';
  export interface SystemConfig { id: SystemId; groupId: string; url: string }
  export interface AllowedSystem { id: SystemId; url: string }
  export function resolveSystems(groups: string[], config: SystemConfig[]): AllowedSystem[];
  export function readSystemConfig(env: (name: string) => string | undefined): { config: SystemConfig[]; missing: string[] };
  ```
  Secret names read by `readSystemConfig`: `PORTAL_GROUP_ECP_PIMARON`, `PORTAL_URL_ECP_PIMARON`, `PORTAL_GROUP_ECP_EXACT`, `PORTAL_URL_ECP_EXACT`, `PORTAL_GROUP_HR`, `PORTAL_URL_HR`. A system with either secret missing is left out of `config` and both its names are checked into `missing`.

- [ ] **Step 1: Write the failing tests**

```ts
import { describe, expect, it } from 'vitest';
import { readSystemConfig, resolveSystems, type SystemConfig } from './systems';

const config: SystemConfig[] = [
  { id: 'ecpPimaron', groupId: 'g-ecp-p', url: 'https://ecp-p.example' },
  { id: 'ecpExact', groupId: 'g-ecp-e', url: 'https://ecp-e.example' },
  { id: 'hr', groupId: 'g-hr', url: 'https://hr.example' },
];

describe('resolveSystems', () => {
  it('returns only systems whose group the user is in, in config order', () => {
    expect(resolveSystems(['g-hr', 'other', 'g-ecp-p'], config)).toEqual([
      { id: 'ecpPimaron', url: 'https://ecp-p.example' },
      { id: 'hr', url: 'https://hr.example' },
    ]);
  });
  it('returns nothing for a user in no portal group', () => {
    expect(resolveSystems(['other'], config)).toEqual([]);
  });
  it('matches group ids case-insensitively', () => {
    expect(resolveSystems(['G-HR'], config)).toEqual([{ id: 'hr', url: 'https://hr.example' }]);
  });
});

describe('readSystemConfig', () => {
  it('leaves out a system with a missing secret and reports it', () => {
    const env: Record<string, string> = {
      PORTAL_GROUP_ECP_PIMARON: 'g1', PORTAL_URL_ECP_PIMARON: 'https://a.example',
      PORTAL_GROUP_HR: 'g3',
    };
    const result = readSystemConfig((n) => env[n]);
    expect(result.config.map((c) => c.id)).toEqual(['ecpPimaron']);
    expect(result.missing).toEqual(['PORTAL_GROUP_ECP_EXACT', 'PORTAL_URL_ECP_EXACT', 'PORTAL_URL_HR']);
  });
  it('rejects a URL that is not https', () => {
    const env: Record<string, string> = { PORTAL_GROUP_HR: 'g3', PORTAL_URL_HR: 'javascript:alert(1)' };
    expect(readSystemConfig((n) => env[n]).config).toEqual([]);
  });
});
```

- [ ] **Step 2: Install and run to see it fail**

Run: `npm install -D vitest jose && npm test`
Expected: FAIL, `Cannot find module './systems'`.

- [ ] **Step 3: Implement `systems.ts`** with the two functions above. No imports (the file must load unchanged in Deno and in vitest). A non-https URL counts as missing.

- [ ] **Step 4: Run** `npm test` → PASS (5 tests).

- [ ] **Step 5: Commit** `git add package.json package-lock.json supabase/functions/portal-systems && git commit -m "portal: group-to-system resolver"`

---

### Task 2: Token verification and the `portal-systems` function

**Files:**
- Create: `supabase/functions/portal-systems/verifyToken.ts`
- Create: `supabase/functions/portal-systems/index.ts`
- Create: `supabase/functions/portal-systems/deno.json` with `{"imports":{"jose":"npm:jose@5"}}` (confirm against current Supabase docs that a per-function `deno.json` import map is honoured; if not, use the documented equivalent)
- Modify: `supabase/config.toml` (add `[functions.portal-systems]` with `verify_jwt = true`, same as the existing function)
- Test: `supabase/functions/portal-systems/verifyToken.test.ts`

**Interfaces:**
- Consumes: `resolveSystems`, `readSystemConfig` from Task 1.
- Produces:
  ```ts
  // verifyToken.ts
  import type { JWTVerifyGetKey } from 'jose';
  export interface VerifiedUser { name: string; email: string; groups: string[]; overage: boolean }
  export class TokenError extends Error {}
  export function verifyIdToken(
    token: string,
    opts: { tenantId: string; clientId: string; getKey: JWTVerifyGetKey; now?: Date },
  ): Promise<VerifiedUser>;
  ```
  Verification: algorithm RS256 only, `issuer` exactly `https://login.microsoftonline.com/{tenantId}/v2.0`, `audience` exactly `clientId`, claim `tid` equals `tenantId`. `name` from `name`, `email` from `preferred_username`. `overage` is true when `groups` is absent and `_claim_names.groups` is present. Any failure throws `TokenError`.
- HTTP contract of `index.ts` (later tasks rely on it):
  - `POST` with header `X-Portal-Token: <id token>`; `Authorization`/`apikey` carry the Supabase anon key as for `submit-notifications`.
  - `200 {"name": string, "systems": AllowedSystem[], "overage": boolean}`
  - `401 {"error":"unauthorized"}` on missing token or `TokenError`
  - `500 {"error":"not_configured"}` when `ENTRA_TENANT_ID` or `ENTRA_CLIENT_ID` is unset, or every system is unconfigured
  - `OPTIONS` answers CORS; `Access-Control-Allow-Headers` adds `X-Portal-Token`. `Access-Control-Allow-Origin` is `*` like the existing function (the token, not the origin, is the credential).
  - Production key source: `createRemoteJWKSet(new URL('https://login.microsoftonline.com/{tenantId}/discovery/v2.0/keys'))`, created once per instance.
  - Logs missing secret names with `console.warn`; never logs the token or its claims.

- [ ] **Step 1: Write the failing tests** (`verifyToken.test.ts`). Generate an RS256 key pair with `jose.generateKeyPair` in `beforeAll`, sign tokens with `SignJWT`, pass `getKey: async () => publicKey`.

```ts
const base = { tenantId: 'tenant-1', clientId: 'client-1' };
const claims = { tid: 'tenant-1', name: 'Jan Kowalski', preferred_username: 'jan@pimaron.pl', groups: ['g-hr'] };
const sign = (c: object, o: { iss?: string; aud?: string; exp?: string } = {}) => /* SignJWT with defaults
  iss https://login.microsoftonline.com/tenant-1/v2.0, aud client-1, exp '5m' */;

it('accepts a valid token', async () => {
  expect(await verifyIdToken(await sign(claims), { ...base, getKey })).toEqual(
    { name: 'Jan Kowalski', email: 'jan@pimaron.pl', groups: ['g-hr'], overage: false });
});
it('rejects another tenant issuer', async () => {
  await expect(verifyIdToken(await sign(claims, { iss: 'https://login.microsoftonline.com/other/v2.0' }), { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
});
it('rejects another audience', /* aud: 'client-2' → TokenError */);
it('rejects an expired token', /* exp: '-1m' → TokenError */);
it('rejects a tid that differs from the tenant', /* claims tid 'other' → TokenError */);
it('rejects a token signed with another key', /* second key pair → TokenError */);
it('rejects an unsigned token', /* alg none → TokenError */);
it('reports overage when groups are replaced by _claim_names', async () => {
  const { groups, ...rest } = claims;
  const user = await verifyIdToken(await sign({ ...rest, _claim_names: { groups: 'src1' } }), { ...base, getKey });
  expect(user).toMatchObject({ groups: [], overage: true });
});
it('treats a missing groups claim without overage as no groups', /* groups: [], overage: false */);
```

- [ ] **Step 2: Run** `npm test` → FAIL, module not found.
- [ ] **Step 3: Implement `verifyToken.ts`** with `jose.jwtVerify`.
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Implement `index.ts`** to the HTTP contract above, following the structure and CORS style of `supabase/functions/submit-notifications/index.ts`.
- [ ] **Step 6: Verify** `npm run typecheck && npm run lint` → no new errors (pre-existing warnings outside changed files are left alone, per `.bolt/memory.md`).
- [ ] **Step 7: Commit** `portal: portal-systems edge function`.

---

### Task 3: Browser auth and API modules

**Files:**
- Modify: `package.json` (dependency `@azure/msal-browser`)
- Modify: `src/config/site.ts` – replace `clientPortalAuthEnabled` with
  `export const portalAuth = { tenantId: import.meta.env.VITE_ENTRA_TENANT_ID ?? '', clientId: import.meta.env.VITE_ENTRA_CLIENT_ID ?? '' } as const;`
  `export const portalAuthEnabled = portalAuth.tenantId !== '' && portalAuth.clientId !== '';`
  and update every importer of the old name.
- Modify: `src/vite-env.d.ts` (declare the two variables)
- Create: `.env.example` listing all `VITE_*` names used in `src` with empty values
- Create: `src/lib/portalAuth.ts`
- Create: `src/lib/portalApi.ts`
- Test: `src/lib/portalApi.test.ts`

**Interfaces:**
- Produces:
  ```ts
  // portalAuth.ts — MSAL is imported with `await import('@azure/msal-browser')` inside these functions only
  export interface PortalSession { idToken: string; name: string }
  export type RedirectOutcome = { kind: 'signedIn'; lang: Language } | { kind: 'cancelled' } | { kind: 'none' };
  export function signIn(lang: Language): Promise<void>;          // loginRedirect, scopes ['openid','profile','email'], state = lang
  export function completeRedirect(): Promise<RedirectOutcome>;   // handleRedirectPromise; an error result maps to 'cancelled'
  export function getSession(): Promise<PortalSession | null>;    // active account + acquireTokenSilent; null when none or renewal fails
  export function signOut(lang: Language): Promise<void>;         // logoutRedirect back to the login page in that language

  // portalApi.ts
  export type PortalSystemId = 'ecpPimaron' | 'ecpExact' | 'hr';
  export type PortalSystems =
    | { status: 'ok'; name: string; systems: { id: PortalSystemId; url: string }[] }
    | { status: 'overage' } | { status: 'unauthorized' } | { status: 'error' };
  export function fetchPortalSystems(idToken: string, fetchImpl?: typeof fetch): Promise<PortalSystems>;
  ```
  MSAL config: `authority` `https://login.microsoftonline.com/{tenantId}`, `redirectUri` `${window.location.origin}/pl/portal/login` (one fixed URI per host, so Entra needs one entry per host; the language travels in `state`), `cache.cacheLocation` `'sessionStorage'`. `Language` is the existing type from `src/types`/`src/config/routes.ts`.
  `fetchPortalSystems` posts to `${VITE_SUPABASE_URL}/functions/v1/portal-systems` with `apikey` and `Authorization: Bearer <anon key>` and `X-Portal-Token`. It drops any entry whose `id` is not one of the three ids or whose `url` does not start with `https://`.

- [ ] **Step 1: Write failing tests** for `fetchPortalSystems` with a stub `fetchImpl`: 200 with systems → `ok` (and an entry with id `"x"` or url `http://…` is dropped); 200 with `overage:true` → `overage`; 401 → `unauthorized`; 500 → `error`; rejected fetch → `error`; non-JSON body → `error`.
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Implement both modules.**
- [ ] **Step 4: Run** `npm test && npm run typecheck` → PASS.
- [ ] **Step 5: Verify bundle isolation:** `npm run build && grep -l "msal" dist/assets/*.js` → only lazily loaded chunk(s); the entry chunk and `react-vendor` chunk are not listed.
- [ ] **Step 6: Commit** `portal: Microsoft sign-in and systems API client`.

---

### Task 4: Login page and route guard

**Files:**
- Modify: `src/components/portal/LoginForm.tsx` (replace the e-mail/password form)
- Modify: `src/components/portal/AuthenticatedRoute.tsx`
- Modify: `src/pages/portal/PortalLoginPage.tsx` (copy keys only; layout unchanged)
- Modify: `src/i18n/locales/{pl,en,de}/portal.ts`
- Delete: `src/components/portal/PasswordField.tsx` and `src/pages/portal/PortalForgotPasswordPage.tsx` with its route id `portalForgotPassword` in `src/config/routes.ts`, `src/app/LangRoutes.tsx`, `src/types/routes.ts`, if nothing else imports them after this task (`grep -rn` to confirm). `portalRequestAccess` stays.

**Interfaces:**
- Consumes: `signIn`, `completeRedirect`, `getSession` (Task 3), `portalAuthEnabled` (Task 3).
- Behaviour:
  - `LoginForm` when `portalAuthEnabled`: one primary button "Zaloguj kontem Microsoft" calling `signIn(lang)`; under it the existing link "Poproś o dostęp" under a line "Jesteś klientem?"; the existing `SecurityNotice`. In an effect on mount it calls `completeRedirect()`: `signedIn` → `navigate(getPathForPage('portalDashboard', outcome.lang), { replace: true })`; `cancelled` → inline message `login.cancelled`; `none` → if `getSession()` resolves non-null, navigate to the dashboard.
  - `LoginForm` when not enabled: unchanged disabled notice.
  - `AuthenticatedRoute`: not enabled → redirect to login (as today). Enabled → render a height-of-screen loading block while `getSession()` is pending (effect, not during render); `null` → redirect to login; otherwise render children.
- PL copy (new/changed keys in `portal.ts`):
  - `login.title`: "Portal pracownika"
  - `login.description`: "Zaloguj się firmowym kontem Microsoft 365, aby przejść do swoich systemów."
  - `login.microsoft`: "Zaloguj kontem Microsoft"
  - `login.cancelled`: "Logowanie zostało przerwane. Spróbuj ponownie."
  - `login.clientPrompt`: "Jesteś klientem?"
  - Remove keys only used by the deleted password form.

- [ ] **Step 1: Implement** the changes above.
- [ ] **Step 2: Verify** `npm run typecheck && npm run lint && npm run build` → pass; `grep -rn "PasswordField\|portalForgotPassword\|clientPortalAuthEnabled" src` → no results.
- [ ] **Step 3: Verify without Entra variables:** `npm run dev`, open `/pl/portal/login` → the disabled notice shows, `/pl/portal/dashboard` redirects to login, console has no errors.
- [ ] **Step 4: Commit** `portal: Microsoft login page and guarded routes`.

---

### Task 5: "Twoje systemy" dashboard

**Files:**
- Modify: `src/pages/portal/PortalDashboardPage.tsx`
- Create: `src/components/portal/SystemTile.tsx`
- Modify: `src/components/portal/PortalLayout.tsx` (signed-in header: user name and "Wyloguj")
- Modify: `src/app/LangRoutes.tsx`, `src/config/routes.ts`, `src/types/routes.ts` – remove the unused protected ids `portalProjects`, `portalReports`, `portalDocuments`, `portalProfile` (they all render the dashboard today)
- Modify: `src/i18n/locales/{pl,en,de}/portal.ts`

**Interfaces:**
- Consumes: `getSession`, `signOut` (Task 3), `fetchPortalSystems`, `PortalSystems` (Task 3).
- Behaviour: on mount (effect) get the session, call `fetchPortalSystems(session.idToken)`, render by status:
  - `ok` with systems → heading, then a responsive grid of `SystemTile` (1 column mobile, 2 from `sm`, 3 from `lg`), each an `<a target="_blank" rel="noopener noreferrer">` with icon, name, one-line description and "Otwórz".
  - `ok` with none → `dashboard.noAccess` with a `mailto:office.s@pimaron.com` link.
  - `overage` → `dashboard.overage`.
  - `unauthorized` → `signOut`-free redirect to login with the message `dashboard.outsideCompany` shown there (pass via router `state`).
  - `error` → `dashboard.error` and a "Spróbuj ponownie" button that refetches.
  - While loading: skeleton tiles of the final tile height (no layout shift).
- Icons (`lucide-react`): `ecpPimaron` → `Clock`, `ecpExact` → `Timer`, `hr` → `Users`.
- PL copy:
  - `dashboard.title`: "Twoje systemy"
  - `dashboard.welcome`: "Dzień dobry, {{name}}."
  - `dashboard.open`: "Otwórz"
  - `dashboard.systems.ecpPimaron.name`: "ECP PIMARON"; `.description`: "Ewidencja czasu pracy PIMARON."
  - `dashboard.systems.ecpExact.name`: "ECP EXACT"; `.description`: "Ewidencja czasu pracy EXACT."
  - `dashboard.systems.hr.name`: "PIMARON HR"; `.description`: "Sprawy kadrowe i rekrutacja."
  - `dashboard.noAccess`: "Nie masz jeszcze dostępu do żadnego systemu. Napisz na {{email}}."
  - `dashboard.overage`: "Nie udało się odczytać Twoich uprawnień. Skontaktuj się z administratorem."
  - `dashboard.outsideCompany`: "To konto nie należy do organizacji PIMARON."
  - `dashboard.error`: "Nie udało się wczytać systemów."
  - `dashboard.retry`: "Spróbuj ponownie"
  - `dashboard.signOut`: "Wyloguj"

- [ ] **Step 1: Implement.**
- [ ] **Step 2: Verify** `npm test && npm run typecheck && npm run lint && npm run build` → pass.
- [ ] **Step 3: Commit** `portal: Twoje systemy dashboard`.

---

### Task 6: Navigation label, records, and setup notes

**Files:**
- Modify: `src/i18n/locales/{pl,en,de}/navigation.ts` – header and footer portal link label: PL "Portal pracownika", EN "Employee portal", DE "Mitarbeiterportal". Links keep `/{lang}/portal/login`.
- Modify: `FILES.md` (sizes of every created/changed file; remove deleted files), `ZMIANY.md` (new section)
- Modify: `.bolt/memory.md` – add under "Decisions": portal = employee portal with Microsoft 365 sign-in, tiles decided by Edge Function `portal-systems`, variables and secrets by name, MSAL lazy-loaded.
- Create: `docs/portal-konfiguracja.md` (Polish, for the owner) with the exact names to set:
  - Site variables: `VITE_ENTRA_TENANT_ID`, `VITE_ENTRA_CLIENT_ID`.
  - Function secrets: `ENTRA_TENANT_ID`, `ENTRA_CLIENT_ID`, and the six `PORTAL_GROUP_*` / `PORTAL_URL_*` names from Task 1.
  - Entra app registration: single tenant; platform "Single-page application"; redirect URIs `https://pimaron.bolt.host/pl/portal/login` now and `https://pimaron.pl/pl/portal/login` at domain move; token configuration → groups claim → security groups, emitted as group ID in the ID token; three security groups `Portal-ECP-Pimaron`, `Portal-ECP-Exact`, `Portal-HR`. Check each click path against current Microsoft Learn pages while writing; do not write menu names from memory.
  - Acceptance checklist the owner runs after deploy: account in one group sees one tile; account in all three sees three in order; account in none sees the no-access message; a private Microsoft account cannot sign in; sign-out returns to the login page; tiles open in a new tab.

- [ ] **Step 1: Implement.**
- [ ] **Step 2: Verify** each `FILES.md` line for changed files equals `wc -c < file`; `npm run build` passes; `grep -c "noindex" dist/pl/portal/login/index.html` is not applicable (portal pages are not prerendered) — instead confirm `ls dist/pl | grep portal` prints nothing.
- [ ] **Step 3: Commit** `portal: labels, file list, setup notes`.

---

## Not in this plan

- Deploying the function and setting variables/secrets (depends on how the Bolt project publishes; owner action, described in `docs/portal-konfiguracja.md`).
- Moving the site to pimaron.pl, removing `noindex` from public pages.
- Microsoft login inside ECP PIMARON, ECP EXACT, PIMARON HR (stages 2–4).
