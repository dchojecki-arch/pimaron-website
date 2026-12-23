import { describe, expect, it } from 'vitest';
import { fetchPortalSystems } from './portalApi';

function respond(status: number, body: unknown): typeof fetch {
  return (async () =>
    new Response(typeof body === 'string' ? body : JSON.stringify(body), { status })) as typeof fetch;
}

describe('fetchPortalSystems', () => {
  it('returns the allowed systems', async () => {
    const result = await fetchPortalSystems(
      'token',
      respond(200, { name: 'Jan', systems: [{ id: 'hr', url: 'https://hr.example' }], overage: false }),
    );
    expect(result).toEqual({ status: 'ok', name: 'Jan', systems: [{ id: 'hr', url: 'https://hr.example' }] });
  });

  it('drops entries with an unknown id or a non-https url', async () => {
    const result = await fetchPortalSystems(
      'token',
      respond(200, {
        name: 'Jan',
        systems: [
          { id: 'x', url: 'https://x.example' },
          { id: 'hr', url: 'http://hr.example' },
          { id: 'ecpExact', url: 'javascript:alert(1)' },
          { id: 'ecpPimaron', url: 'https://ecp.example' },
        ],
        overage: false,
      }),
    );
    expect(result).toEqual({
      status: 'ok',
      name: 'Jan',
      systems: [{ id: 'ecpPimaron', url: 'https://ecp.example' }],
    });
  });

  it('sends the token in X-Portal-Token', async () => {
    let seen: Headers | undefined;
    const spy = (async (_url: RequestInfo | URL, init?: RequestInit) => {
      seen = new Headers(init?.headers);
      return new Response(JSON.stringify({ name: '', systems: [], overage: false }), { status: 200 });
    }) as typeof fetch;
    await fetchPortalSystems('abc', spy);
    expect(seen?.get('X-Portal-Token')).toBe('abc');
  });

  it('reports overage', async () => {
    expect(await fetchPortalSystems('t', respond(200, { name: 'Jan', systems: [], overage: true }))).toEqual({
      status: 'overage',
    });
  });

  it('reports unauthorized on 401', async () => {
    expect(await fetchPortalSystems('t', respond(401, { error: 'unauthorized' }))).toEqual({
      status: 'unauthorized',
    });
  });

  it('reports error on 500', async () => {
    expect(await fetchPortalSystems('t', respond(500, { error: 'not_configured' }))).toEqual({ status: 'error' });
  });

  it('reports error when the request fails', async () => {
    const failing = (async () => {
      throw new Error('offline');
    }) as typeof fetch;
    expect(await fetchPortalSystems('t', failing)).toEqual({ status: 'error' });
  });

  it('reports error on a non-JSON body', async () => {
    expect(await fetchPortalSystems('t', respond(200, '<html>'))).toEqual({ status: 'error' });
  });

  it('reports error on a body of the wrong shape', async () => {
    expect(await fetchPortalSystems('t', respond(200, { systems: 'nope' }))).toEqual({ status: 'error' });
  });
});
