import { useEffect, useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { portalAuthEnabled } from '@/config/site';
import { getSession } from '@/lib/portalAuth';

interface AuthenticatedRouteProps {
  children: ReactNode;
}

type SessionState = 'checking' | 'signedIn' | 'signedOut';

/** Shows its children only to an employee signed in with Microsoft 365. */
export default function AuthenticatedRoute({ children }: AuthenticatedRouteProps) {
  const lang = useCurrentLanguage();
  const [state, setState] = useState<SessionState>(portalAuthEnabled ? 'checking' : 'signedOut');

  useEffect(() => {
    if (!portalAuthEnabled) return;
    let active = true;
    void getSession().then((session) => {
      if (active) setState(session !== null ? 'signedIn' : 'signedOut');
    });
    return () => {
      active = false;
    };
  }, []);

  if (state === 'signedOut') {
    return <Navigate to={getPathForPage('portalLogin', lang)} replace />;
  }

  if (state === 'checking') {
    return (
      <div className="flex items-center justify-center min-h-[100svh]" aria-live="polite" aria-busy="true">
        <div className="w-8 h-8 border-2 border-sand-300 border-t-steel rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
