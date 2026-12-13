import { Navigate, useLocation } from 'react-router-dom';

import { languagePathPrefixes } from '@/config/routes';
import { preferredLanguage } from '@/i18n';

export default function RootRedirect() {
  const location = useLocation();
  const rest = location.pathname === '/' ? '' : location.pathname;
  const target = `${languagePathPrefixes[preferredLanguage()]}${rest}${location.search}${location.hash}`;

  return <Navigate to={target} replace />;
}
