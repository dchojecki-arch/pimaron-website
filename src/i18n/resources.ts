import type { LanguageCode } from '@/types/routes';

type LanguageBundle = Record<string, object>;

const loaders: Record<LanguageCode, () => Promise<{ default: LanguageBundle }>> = {
  pl: () => import('./locales/pl'),
  en: () => import('./locales/en'),
  de: () => import('./locales/de'),
};

export async function loadLanguageBundle(lang: LanguageCode): Promise<LanguageBundle> {
  return (await loaders[lang]()).default;
}
