import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { clientPortalAuthEnabled } from '@/config/site';

interface AuthenticatedRouteProps {
  children: ReactNode;
}

export default function AuthenticatedRoute({ children }: AuthenticatedRouteProps) {
  const lang = useCurrentLanguage();
  const location = useLocation();

  if (!clientPortalAuthEnabled) {
    return <Navigate to={getPathForPage('portalLogin', lang)} state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
