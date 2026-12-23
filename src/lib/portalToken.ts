/**
 * True when the ID token is still valid for at least a minute.
 * Timing only: the token is verified on the server, never here.
 */
export function isTokenFresh(idToken: string, now: Date = new Date()): boolean {
  try {
    const payload = idToken.split('.')[1] ?? '';
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const exp: unknown = (JSON.parse(json) as Record<string, unknown>).exp;
    return typeof exp === 'number' && exp * 1000 - now.getTime() > 60_000;
  } catch {
    return false;
  }
}
