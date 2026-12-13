import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { getLanguageFromPath, getPathForPage, detectBrowserLanguage, routes } from '@/config/routes';
import type { LanguageCode, PageId } from '@/types/routes';
import { STORAGE_KEY, switchLanguage } from '@/i18n';
import { trackEvent } from '@/lib/analytics';

export function useLanguageSwitch() {
  const navigate = useNavigate();
  const location = useLocation();

  const getCurrentPageId = useCallback((): PageId => {
    const currentLang = getLanguageFromPath(location.pathname);
    const pathWithoutLang = location.pathname.replace(/\/+$/, '').replace(`/${currentLang}`, '');
    const cleanPath = pathWithoutLang;

    for (const route of routes) {
      const routePathForLang = route.paths[currentLang];
      const routePathWithoutLang = routePathForLang.replace(`/${currentLang}`, '');
      if (routePathWithoutLang === cleanPath) {
        return route.id;
      }
    }
    return 'home';
  }, [location.pathname]);

  const changeLanguage = useCallback(
    (targetLang: LanguageCode) => {
      const currentLang = getLanguageFromPath(location.pathname);
      if (currentLang === targetLang) return;

      const pageId = getCurrentPageId();
      const newPath = getPathForPage(pageId, targetLang);

      localStorage.setItem(STORAGE_KEY, targetLang);
      void switchLanguage(targetLang);
      trackEvent('language_switch', { interaction_type: `${currentLang}_to_${targetLang}` });
      navigate(newPath + location.search + location.hash);
    },
    [location.pathname, location.search, location.hash, navigate, getCurrentPageId],
  );

  return {
    currentLanguage: getLanguageFromPath(location.pathname),
    changeLanguage,
    detectBrowserLanguage,
  };
}
