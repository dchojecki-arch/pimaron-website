import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { I18nextProvider } from 'react-i18next';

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

interface AppShellProps {
  /** Wraps the routes in a router: BrowserRouter in the browser, StaticRouter when prerendering. */
  router: (children: ReactNode) => ReactNode;
  helmetContext?: object;
}

export function AppShell({ router, helmetContext }: AppShellProps) {
  return (
    <I18nextProvider i18n={i18n}>
      <HelmetProvider context={helmetContext}>
        {router(
          <>
            <RouteEffects />
            <AppRoutes />
          </>,
        )}
      </HelmetProvider>
    </I18nextProvider>
  );
}

export default function App() {
  return <AppShell router={(children) => <BrowserRouter>{children}</BrowserRouter>} />;
}
