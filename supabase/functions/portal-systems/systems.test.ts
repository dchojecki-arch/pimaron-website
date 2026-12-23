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
      PORTAL_GROUP_ECP_PIMARON: 'g1',
      PORTAL_URL_ECP_PIMARON: 'https://a.example',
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
