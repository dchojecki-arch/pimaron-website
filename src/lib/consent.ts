export type CookieCategory = 'necessary' | 'analytics' | 'marketing';

export interface ConsentState {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  version: string;
  timestamp: string;
}

const STORAGE_KEY = 'pimaron_consent';
const CONSENT_VERSION = '1.0.0';

export function getConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setConsent(categories: Omit<ConsentState, 'version' | 'timestamp' | 'necessary'>): ConsentState {
  const state: ConsentState = {
    ...categories,
    necessary: true,
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('pimaron:consent-change', { detail: state }));
  } catch {
    // localStorage may be unavailable
  }
  return state;
}

export function revokeConsent(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('pimaron:consent-change', { detail: null }));
  } catch {
    // localStorage may be unavailable
  }
}

export function hasConsent(category: CookieCategory): boolean {
  const consent = getConsent();
  if (!consent) return false;
  if (category === 'necessary') return true;
  return consent[category] === true;
}

export function hasAnalyticsConsent(): boolean {
  return hasConsent('analytics');
}

export { CONSENT_VERSION };
