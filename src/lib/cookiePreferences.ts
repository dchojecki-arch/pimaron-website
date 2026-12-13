export function openCookiePreferences(): void {
  localStorage.removeItem('pimaron_consent');
  window.dispatchEvent(new CustomEvent('pimaron:consent-reset'));
}
