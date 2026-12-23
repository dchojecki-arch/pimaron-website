export type PortalSystemId = 'ecpPimaron' | 'ecpExact' | 'hr';

export interface PortalSystem {
  id: PortalSystemId;
  url: string;
}

export type PortalSystems =
  | { status: 'ok'; name: string; systems: PortalSystem[] }
  | { status: 'overage' }
  | { status: 'unauthorized' }
  | { status: 'error' };

const SYSTEM_IDS: readonly string[] = ['ecpPimaron', 'ecpExact', 'hr'];

function isPortalSystem(value: unknown): value is PortalSystem {
  if (typeof value !== 'object' || value === null) return false;
  const { id, url } = value as Record<string, unknown>;
  return typeof id === 'string' && SYSTEM_IDS.includes(id) && typeof url === 'string' && url.startsWith('https://');
}

/**
 * Asks the server which systems the signed-in employee may open.
 * The server decides from the verified Microsoft token; nothing is decided here.
 */
export async function fetchPortalSystems(idToken: string, fetchImpl: typeof fetch = fetch): Promise<PortalSystems> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

  try {
    const response = await fetchImpl(`${supabaseUrl}/functions/v1/portal-systems`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'X-Portal-Token': idToken,
      },
    });

    if (response.status === 401) return { status: 'unauthorized' };
    if (!response.ok) return { status: 'error' };

    const body: unknown = await response.json();
    if (typeof body !== 'object' || body === null) return { status: 'error' };

    const { name, systems, overage } = body as Record<string, unknown>;
    if (overage === true) return { status: 'overage' };
    if (!Array.isArray(systems)) return { status: 'error' };

    return {
      status: 'ok',
      name: typeof name === 'string' ? name : '',
      systems: systems.filter(isPortalSystem).map(({ id, url }) => ({ id, url })),
    };
  } catch {
    return { status: 'error' };
  }
}
