import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { I18nextProvider } from 'react-i18next';
import { BrowserRouter } from 'react-router-dom';

import i18n, { switchLanguage } from '@/i18n';
import { getLanguageFromPath, routes } from '@/config/routes';
import { trackEvent, trackPageView } from '@/lib/analytics';
import AppRoutes from '@/app/AppRoutes';
import type { PageId } from '@/types/routes';

const SERVICE_PAGES: PageId[] = [
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
];

function RouteEffects() {
  const { pathname } = useLocation();
  const lang = getLanguageFromPath(pathname);

  useEffect(() => {
    void switchLanguage(lang);
  }, [lang]);

  useEffect(() => {
    trackPageView();
    const pageId = routes.find((r) => r.paths[lang] === pathname.replace(/\/+$/, ''))?.id;
    if (pageId && SERVICE_PAGES.includes(pageId)) trackEvent('service_view', { service_type: pageId });
    if (pageId === 'careers') trackEvent('career_view');
  }, [pathname, lang]);

  return null;
}

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <HelmetProvider>
        <BrowserRouter>
          <RouteEffects />
          <AppRoutes />
        </BrowserRouter>
      </HelmetProvider>
    </I18nextProvider>
  );
}
