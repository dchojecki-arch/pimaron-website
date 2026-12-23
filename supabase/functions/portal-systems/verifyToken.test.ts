import { beforeAll, describe, expect, it } from 'vitest';
import { generateKeyPair, SignJWT, UnsecuredJWT, type JWTVerifyGetKey, type KeyLike } from 'jose';
import { TokenError, verifyIdToken } from './verifyToken';

const base = { tenantId: 'tenant-1', clientId: 'client-1' };
const claims = {
  tid: 'tenant-1',
  name: 'Jan Kowalski',
  preferred_username: 'jan@pimaron.pl',
  groups: ['g-hr'],
};

let privateKey: KeyLike;
let otherPrivateKey: KeyLike;
let getKey: JWTVerifyGetKey;

beforeAll(async () => {
  const pair = await generateKeyPair('RS256');
  const other = await generateKeyPair('RS256');
  privateKey = pair.privateKey;
  otherPrivateKey = other.privateKey;
  getKey = async () => pair.publicKey;
});

function sign(
  payload: Record<string, unknown>,
  o: { iss?: string; aud?: string; exp?: string; key?: KeyLike } = {},
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'RS256' })
    .setIssuer(o.iss ?? 'https://login.microsoftonline.com/tenant-1/v2.0')
    .setAudience(o.aud ?? 'client-1')
    .setIssuedAt()
    .setExpirationTime(o.exp ?? '5m')
    .sign(o.key ?? privateKey);
}

describe('verifyIdToken', () => {
  it('accepts a valid token', async () => {
    expect(await verifyIdToken(await sign(claims), { ...base, getKey })).toEqual({
      name: 'Jan Kowalski',
      email: 'jan@pimaron.pl',
      groups: ['g-hr'],
      overage: false,
    });
  });

  it('rejects another tenant issuer', async () => {
    const token = await sign(claims, { iss: 'https://login.microsoftonline.com/other/v2.0' });
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects another audience', async () => {
    const token = await sign(claims, { aud: 'client-2' });
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects an expired token', async () => {
    const token = await sign(claims, { exp: '-1m' });
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects a tid that differs from the tenant', async () => {
    const token = await sign({ ...claims, tid: 'other' });
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects a token signed with another key', async () => {
    const token = await sign(claims, { key: otherPrivateKey });
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects an unsigned token', async () => {
    const token = new UnsecuredJWT(claims)
      .setIssuer('https://login.microsoftonline.com/tenant-1/v2.0')
      .setAudience('client-1')
      .setExpirationTime('5m')
      .encode();
    await expect(verifyIdToken(token, { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('rejects an empty token', async () => {
    await expect(verifyIdToken('', { ...base, getKey })).rejects.toBeInstanceOf(TokenError);
  });

  it('reports overage when groups are replaced by _claim_names', async () => {
    const { groups: _groups, ...rest } = claims;
    void _groups;
    const token = await sign({ ...rest, _claim_names: { groups: 'src1' } });
    expect(await verifyIdToken(token, { ...base, getKey })).toMatchObject({ groups: [], overage: true });
  });

  it('reports overage when the token carries hasgroups instead of groups', async () => {
    const { groups: _groups, ...rest } = claims;
    void _groups;
    const token = await sign({ ...rest, hasgroups: true });
    expect(await verifyIdToken(token, { ...base, getKey })).toMatchObject({ groups: [], overage: true });
  });

  it('treats a missing groups claim without overage as no groups', async () => {
    const { groups: _groups, ...rest } = claims;
    void _groups;
    expect(await verifyIdToken(await sign(rest), { ...base, getKey })).toMatchObject({
      groups: [],
      overage: false,
    });
  });
});
