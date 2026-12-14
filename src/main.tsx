import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/manrope/wght.css';
// One weight of the mono face is enough for the small technical labels (saves two font files).
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-ext-400.css';
import './index.css';
import { initI18n, preferredLanguage } from '@/i18n';
import { languagePathPrefixes, getLanguageFromPath, supportedLanguages } from '@/config/routes';
import { initAnalytics } from '@/lib/analytics';

// Usually already set by the inline script in index.html, before the first paint.
document.documentElement.classList.add('js-ready');

const { pathname } = window.location;
const hasLangPrefix = supportedLanguages.some((l) => pathname === languagePathPrefixes[l] || pathname.startsWith(`${languagePathPrefixes[l]}/`));

void initI18n(hasLangPrefix ? getLanguageFromPath(pathname) : preferredLanguage()).then(() => {
  initAnalytics();
  const container = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  // Pages prerendered at build time already hold their markup: attach to it instead of re-rendering.
  if (container.dataset.prerendered === 'true' && container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
});
