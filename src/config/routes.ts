import type { LanguageCode, PageId, RouteDefinition } from '@/types/routes';

export const supportedLanguages: LanguageCode[] = ['pl', 'en', 'de'];

export const defaultLanguage: LanguageCode = 'pl';

export const languageLabels: Record<LanguageCode, string> = {
  pl: 'Polski',
  en: 'English',
  de: 'Deutsch',
};

export const languageFlags: Record<LanguageCode, string> = {
  pl: '🇵🇱',
  en: '🇬🇧',
  de: '🇩🇪',
};

export const languageNativeNames: Record<LanguageCode, string> = {
  pl: 'Polski',
  en: 'English',
  de: 'Deutsch',
};

export const languagePathPrefixes: Record<LanguageCode, string> = {
  en: '/en',
  de: '/de',
  pl: '/pl',
};

export const routes: RouteDefinition[] = [
  {
    id: 'home',
    paths: { en: '/en', de: '/de', pl: '/pl' },
  },
  {
    id: 'services',
    paths: {
      en: '/en/services',
      de: '/de/dienstleistungen',
      pl: '/pl/uslugi',
    },
  },
  {
    id: 'residentEngineering',
    paths: {
      en: '/en/services/resident-engineering',
      de: '/de/dienstleistungen/resident-engineering',
      pl: '/pl/uslugi/rezydent-qm',
    },
  },
  {
    id: 'qualityControl',
    paths: {
      en: '/en/services/quality-control',
      de: '/de/dienstleistungen/qualitaetskontrolle',
      pl: '/pl/uslugi/kontrola-jakosci',
    },
  },
  {
    id: 'productionOutsourcing',
    paths: {
      en: '/en/services/production-outsourcing',
      de: '/de/dienstleistungen/produktionsoutsourcing',
      pl: '/pl/uslugi/outsourcing-produkcji',
    },
  },
  {
    id: 'sortingInspection',
    paths: {
      en: '/en/services/sorting-inspection',
      de: '/de/dienstleistungen/sortierung-und-pruefung',
      pl: '/pl/uslugi/sortowanie-i-kontrola',
    },
  },
  {
    id: 'rework',
    paths: {
      en: '/en/services/rework',
      de: '/de/dienstleistungen/nacharbeitung',
      pl: '/pl/uslugi/naprawa',
    },
  },
  {
    id: 'productionSupport',
    paths: {
      en: '/en/services/production-support',
      de: '/de/dienstleistungen/produktionsunterstuetzung',
      pl: '/pl/uslugi/wsparcie-produkcji',
    },
  },
  {
    id: 'industries',
    paths: {
      en: '/en/industries',
      de: '/de/branchen',
      pl: '/pl/branze',
    },
  },
  {
    id: 'automotive',
    paths: {
      en: '/en/industries/automotive',
      de: '/de/branchen/automobilindustrie',
      pl: '/pl/branze/motoryzacja',
    },
  },
  {
    id: 'about',
    paths: {
      en: '/en/about',
      de: '/de/ueber-uns',
      pl: '/pl/o-nas',
    },
  },
  {
    id: 'quality',
    paths: {
      en: '/en/quality',
      de: '/de/qualitaet',
      pl: '/pl/jakosc',
    },
  },
  {
    id: 'careers',
    paths: {
      en: '/en/careers',
      de: '/de/karriere',
      pl: '/pl/kariera',
    },
  },
  {
    id: 'contact',
    paths: {
      en: '/en/contact',
      de: '/de/kontakt',
      pl: '/pl/kontakt',
    },
  },
  {
    id: 'privacy',
    paths: {
      en: '/en/privacy',
      de: '/de/datenschutz',
      pl: '/pl/prywatnosc',
    },
  },
  {
    id: 'cookies',
    paths: {
      en: '/en/cookies',
      de: '/de/cookies',
      pl: '/pl/cookies',
    },
  },
  {
    id: 'imprint',
    paths: {
      en: '/en/imprint',
      de: '/de/impressum',
      pl: '/pl/imprint',
    },
  },
  {
    id: 'thankYou',
    paths: {
      en: '/en/thank-you',
      de: '/de/danke',
      pl: '/pl/dziekujemy',
    },
  },
  {
    id: 'notFound',
    paths: {
      en: '/en/404',
      de: '/de/404',
      pl: '/pl/404',
    },
  },
  {
    id: 'portalLogin',
    paths: {
      en: '/en/portal/login',
      de: '/de/portal/login',
      pl: '/pl/portal/login',
    },
  },
  {
    id: 'portalRequestAccess',
    paths: {
      en: '/en/portal/request-access',
      de: '/de/portal/zugang-anfordern',
      pl: '/pl/portal/zadostep',
    },
  },
  {
    id: 'portalForgotPassword',
    paths: {
      en: '/en/portal/forgot-password',
      de: '/de/portal/passwort-vergessen',
      pl: '/pl/portal/przypomnienie-hasla',
    },
  },
  {
    id: 'portalDashboard',
    paths: {
      en: '/en/portal/dashboard',
      de: '/de/portal/dashboard',
      pl: '/pl/portal/dashboard',
    },
  },
  {
    id: 'portalProjects',
    paths: {
      en: '/en/portal/projects',
      de: '/de/portal/projekte',
      pl: '/pl/portal/projekty',
    },
  },
  {
    id: 'portalReports',
    paths: {
      en: '/en/portal/reports',
      de: '/de/portal/berichte',
      pl: '/pl/portal/raporty',
    },
  },
  {
    id: 'portalDocuments',
    paths: {
      en: '/en/portal/documents',
      de: '/de/portal/dokumente',
      pl: '/pl/portal/dokumenty',
    },
  },
  {
    id: 'portalProfile',
    paths: {
      en: '/en/portal/profile',
      de: '/de/portal/profil',
      pl: '/pl/portal/profil',
    },
  },
];

const routeById = new Map<PageId, RouteDefinition>(
  routes.map((r) => [r.id, r]),
);

export function getRouteById(id: PageId): RouteDefinition | undefined {
  return routeById.get(id);
}

export function getPathForPage(id: PageId, lang: LanguageCode): string {
  const route = routeById.get(id);
  if (!route) {
    return languagePathPrefixes[lang];
  }
  return route.paths[lang];
}

export function getLanguageFromPath(pathname: string): LanguageCode {
  for (const lang of supportedLanguages) {
    const prefix = `/${lang}`;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return lang;
    }
  }
  return defaultLanguage;
}

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return defaultLanguage;
  const navLang = navigator.language.toLowerCase();
  if (navLang.startsWith('pl')) return 'pl';
  if (navLang.startsWith('de')) return 'de';
  return 'en';
}
