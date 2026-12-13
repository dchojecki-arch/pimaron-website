import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import { defaultLanguage, detectBrowserLanguage, supportedLanguages } from '@/config/routes';
import type { LanguageCode } from '@/types/routes';
import { loadLanguageBundle } from './resources';

export const STORAGE_KEY = 'pimaron_lang';

export function preferredLanguage(): LanguageCode {
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  return supportedLanguages.includes(stored as LanguageCode) ? (stored as LanguageCode) : detectBrowserLanguage();
}

async function addLanguage(lang: LanguageCode): Promise<void> {
  if (i18n.hasResourceBundle(lang, 'common')) return;
  const bundle = await loadLanguageBundle(lang);
  for (const [ns, data] of Object.entries(bundle)) {
    i18n.addResourceBundle(lang, ns, data, true, true);
  }
}

export async function initI18n(lang: LanguageCode): Promise<void> {
  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      lng: lang,
      resources: {},
      partialBundledLanguages: true,
      fallbackLng: false,
      supportedLngs: supportedLanguages,
      ns: ['common'],
      defaultNS: 'common',
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        lookupLocalStorage: STORAGE_KEY,
        caches: ['localStorage'],
      },
    });
  await addLanguage(lang);
}

export async function switchLanguage(lang: LanguageCode): Promise<void> {
  if (!supportedLanguages.includes(lang)) lang = defaultLanguage;
  await addLanguage(lang);
  if (i18n.language !== lang) await i18n.changeLanguage(lang);
}

export default i18n;
