import type { AccountInfo, IPublicClientApplication } from '@azure/msal-browser';

import { getPathForPage, supportedLanguages } from '@/config/routes';
import { portalAuth } from '@/config/site';
import { isTokenFresh } from '@/lib/portalToken';
import type { LanguageCode } from '@/types/routes';

// Microsoft 365 sign-in for the employee portal.
// The Microsoft library is loaded on demand, so public pages never download it,
// and nothing here runs during prerender (callers use these from effects and handlers).

export interface PortalSession {
  idToken: string;
  name: string;
}

export type RedirectOutcome =
  | { kind: 'signedIn'; lang: LanguageCode }
  | { kind: 'cancelled' }
  | { kind: 'none' };

const SCOPES = ['openid', 'profile', 'email'];
/** One fixed return address per host keeps the Entra app registration to a single entry per domain. */
const REDIRECT_LANG: LanguageCode = 'pl';

let clientPromise: Promise<IPublicClientApplication> | null = null;

function loginUrl(lang: LanguageCode): string {
  return `${window.location.origin}${getPathForPage('portalLogin', lang)}`;
}

function toLanguage(value: string | undefined): LanguageCode {
  return (supportedLanguages as readonly string[]).includes(value ?? '') ? (value as LanguageCode) : REDIRECT_LANG;
}

function getClient(): Promise<IPublicClientApplication> {
  if (clientPromise === null) {
    clientPromise = import('@azure/msal-browser').then(async ({ PublicClientApplication }) => {
      const client = new PublicClientApplication({
        auth: {
          clientId: portalAuth.clientId,
          authority: `https://login.microsoftonline.com/${portalAuth.tenantId}`,
          redirectUri: loginUrl(REDIRECT_LANG),
        },
        cache: { cacheLocation: 'sessionStorage' },
      });
      await client.initialize();
      return client;
    });
    clientPromise.catch(() => {
      clientPromise = null;
    });
  }
  return clientPromise;
}

function currentAccount(client: IPublicClientApplication): AccountInfo | null {
  return client.getActiveAccount() ?? client.getAllAccounts()[0] ?? null;
}

export async function signIn(lang: LanguageCode): Promise<void> {
  const client = await getClient();
  await client.loginRedirect({ scopes: SCOPES, state: lang, prompt: 'select_account' });
}

/** Call once when the login page opens: finishes a sign-in that is returning from Microsoft. */
export async function completeRedirect(): Promise<RedirectOutcome> {
  try {
    const client = await getClient();
    const result = await client.handleRedirectPromise();
    if (result === null) return { kind: 'none' };
    client.setActiveAccount(result.account);
    return { kind: 'signedIn', lang: toLanguage(result.state) };
  } catch {
    return { kind: 'cancelled' };
  }
}

/** The current session, renewed silently when the token has expired; null when there is none. */
export async function getSession(): Promise<PortalSession | null> {
  try {
    const client = await getClient();
    const account = currentAccount(client);
    if (account === null) return null;
    let result = await client.acquireTokenSilent({ scopes: SCOPES, account });
    if (!isTokenFresh(result.idToken)) {
      result = await client.acquireTokenSilent({ scopes: SCOPES, account, forceRefresh: true });
    }
    if (!isTokenFresh(result.idToken)) return null;
    return { idToken: result.idToken, name: result.account?.name ?? account.name ?? '' };
  } catch {
    return null;
  }
}

export async function signOut(lang: LanguageCode): Promise<void> {
  const client = await getClient();
  await client.logoutRedirect({
    account: currentAccount(client),
    postLogoutRedirectUri: loginUrl(lang),
  });
}
