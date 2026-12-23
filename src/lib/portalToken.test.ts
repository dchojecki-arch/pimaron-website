import { describe, expect, it } from 'vitest';
import { isTokenFresh } from './portalToken';

function token(payload: object): string {
  const enc = (o: object) => btoa(JSON.stringify(o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${enc({ alg: 'RS256' })}.${enc(payload)}.sig`;
}
const now = new Date('2026-12-23T12:00:00Z');
const at = (iso: string) => Math.floor(new Date(iso).getTime() / 1000);

describe('isTokenFresh', () => {
  it('is fresh when expiry is more than a minute away', () => {
    expect(isTokenFresh(token({ exp: at('2026-12-23T12:05:00Z') }), now)).toBe(true);
  });
  it('is stale when expired', () => {
    expect(isTokenFresh(token({ exp: at('2026-12-23T11:59:00Z') }), now)).toBe(false);
  });
  it('is stale within the last minute', () => {
    expect(isTokenFresh(token({ exp: at('2026-12-23T12:00:30Z') }), now)).toBe(false);
  });
  it('is stale when unreadable', () => {
    expect(isTokenFresh('garbage', now)).toBe(false);
    expect(isTokenFresh(token({}), now)).toBe(false);
  });
});
