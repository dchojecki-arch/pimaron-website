import { useLocation } from 'react-router-dom';

import { getLanguageFromPath } from '@/config/routes';
import type { LanguageCode } from '@/types/routes';

export function useCurrentLanguage(): LanguageCode {
  const location = useLocation();
  return getLanguageFromPath(location.pathname);
}
