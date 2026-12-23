// Group-to-system mapping for the employee portal.
// No imports on purpose: this file loads unchanged in Deno (Edge Function) and in vitest.

export type SystemId = 'ecpPimaron' | 'ecpExact' | 'hr';

export interface SystemConfig {
  id: SystemId;
  groupId: string;
  url: string;
}

export interface AllowedSystem {
  id: SystemId;
  url: string;
}

const SYSTEM_SECRETS: readonly { id: SystemId; group: string; url: string }[] = [
  { id: 'ecpPimaron', group: 'PORTAL_GROUP_ECP_PIMARON', url: 'PORTAL_URL_ECP_PIMARON' },
  { id: 'ecpExact', group: 'PORTAL_GROUP_ECP_EXACT', url: 'PORTAL_URL_ECP_EXACT' },
  { id: 'hr', group: 'PORTAL_GROUP_HR', url: 'PORTAL_URL_HR' },
];

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function resolveSystems(groups: string[], config: SystemConfig[]): AllowedSystem[] {
  const memberOf = new Set(groups.map((g) => g.trim().toLowerCase()));
  return config
    .filter((system) => memberOf.has(system.groupId.trim().toLowerCase()))
    .map(({ id, url }) => ({ id, url }));
}

export function readSystemConfig(
  env: (name: string) => string | undefined,
): { config: SystemConfig[]; missing: string[] } {
  const config: SystemConfig[] = [];
  const missing: string[] = [];

  for (const system of SYSTEM_SECRETS) {
    const groupId = (env(system.group) ?? '').trim();
    const rawUrl = (env(system.url) ?? '').trim();
    const url = isHttpsUrl(rawUrl) ? rawUrl : '';

    if (groupId === '') missing.push(system.group);
    if (url === '') missing.push(system.url);
    if (groupId !== '' && url !== '') config.push({ id: system.id, groupId, url });
  }

  return { config, missing };
}
