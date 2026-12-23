import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { portalAuthEnabled } from '@/config/site';
import { completeRedirect, getSession, signIn } from '@/lib/portalAuth';
import SecurityNotice from './SecurityNotice';

type Notice = 'cancelled' | 'outsideCompany' | null;

interface LoginLocationState {
  portalNotice?: 'outsideCompany';
}

function MicrosoftMark() {
  return (
    <svg viewBox="0 0 21 21" className="w-[18px] h-[18px] flex-shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  );
}

export default function LoginForm() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const cameFromRejectedSession = (location.state as LoginLocationState | null)?.portalNotice === 'outsideCompany';

  const [notice, setNotice] = useState<Notice>(cameFromRejectedSession ? 'outsideCompany' : null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!portalAuthEnabled) return;
    let active = true;

    void (async () => {
      const outcome = await completeRedirect();
      if (!active) return;

      if (outcome.kind === 'signedIn') {
        navigate(getPathForPage('portalDashboard', outcome.lang), { replace: true });
        return;
      }
      if (outcome.kind === 'cancelled') {
        setNotice('cancelled');
        return;
      }
      // Already signed in (for example the page was reopened): go straight to the systems.
      // Not after a rejected session, or the two pages would bounce the visitor back and forth.
      if (cameFromRejectedSession) return;
      const session = await getSession();
      if (active && session !== null) {
        navigate(getPathForPage('portalDashboard', lang), { replace: true });
      }
    })();

    return () => {
      active = false;
    };
    // Runs once per visit to the login page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSignIn = async () => {
    setBusy(true);
    setNotice(null);
    try {
      await signIn(lang);
    } catch {
      setBusy(false);
      setNotice('cancelled');
    }
  };

  if (!portalAuthEnabled) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
          <h3 className="text-heading-sm font-display font-semibold text-ink">{t('login.authDisabledTitle')}</h3>
          <p className="text-body-sm text-ink-500 leading-relaxed">{t('login.authDisabled')}</p>
        </div>
        <Link
          to={getPathForPage('portalRequestAccess', lang)}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
        >
          {t('login.requestAccess')}
        </Link>
        <Link
          to={getPathForPage('home', lang)}
          className="text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
        >
          {t('login.backToSite')}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {notice !== null && (
        <p role="alert" className="p-4 text-body-sm text-ink bg-sand-200/50 border border-sand-300 rounded-sm">
          {t(notice === 'cancelled' ? 'login.cancelled' : 'login.outsideCompany')}
        </p>
      )}

      <button
        type="button"
        onClick={() => void handleSignIn()}
        disabled={busy}
        aria-busy={busy}
        className="inline-flex items-center justify-center gap-3 min-h-[48px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel transition-colors disabled:opacity-70 disabled:cursor-wait"
      >
        <MicrosoftMark />
        {busy ? t('login.signingIn') : t('login.microsoft')}
      </button>

      <SecurityNotice />

      <p className="text-center text-body-sm text-ink-500">
        {t('login.clientPrompt')}{' '}
        <Link
          to={getPathForPage('portalRequestAccess', lang)}
          className="text-steel hover:text-steel-600 transition-colors link-underline"
        >
          {t('login.requestAccess')}
        </Link>
      </p>

      <Link
        to={getPathForPage('home', lang)}
        className="lg:hidden text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
      >
        {t('login.backToSite')}
      </Link>
    </div>
  );
}
