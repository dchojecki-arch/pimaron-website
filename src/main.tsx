import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-ext-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-ext-500.css';
import './index.css';
import { initI18n, preferredLanguage } from '@/i18n';
import { languagePathPrefixes, getLanguageFromPath, supportedLanguages } from '@/config/routes';
import { initAnalytics } from '@/lib/analytics';

document.documentElement.classList.add('js-ready');

const { pathname } = window.location;
const hasLangPrefix = supportedLanguages.some((l) => pathname === languagePathPrefixes[l] || pathname.startsWith(`${languagePathPrefixes[l]}/`));

void initI18n(hasLangPrefix ? getLanguageFromPath(pathname) : preferredLanguage()).then(() => {
  initAnalytics();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
