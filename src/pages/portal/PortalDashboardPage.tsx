import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { company } from '@/config/company';
import { getPathForPage } from '@/config/routes';
import { fetchPortalSystems, type PortalSystems } from '@/lib/portalApi';
import { getSession, signOut } from '@/lib/portalAuth';
import PortalLogo from '@/components/portal/PortalLogo';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import SystemTile, { SystemTileSkeleton } from '@/components/portal/SystemTile';

type ViewState = { status: 'loading' } | PortalSystems;

const ACCESS_CONTACT = company.email;

export default function PortalDashboardPage() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();
  const navigate = useNavigate();
  const [view, setView] = useState<ViewState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  const toLogin = useCallback(
    (rejected: boolean) => {
      navigate(getPathForPage('portalLogin', lang), {
        replace: true,
        state: rejected ? { portalNotice: 'outsideCompany' } : undefined,
      });
    },
    [lang, navigate],
  );

  useEffect(() => {
    let active = true;

    void (async () => {
      const session = await getSession();
      if (!active) return;
      if (session === null) {
        toLogin(false);
        return;
      }
      const result = await fetchPortalSystems(session.idToken);
      if (!active) return;
      if (result.status === 'unauthorized') {
        toLogin(true);
        return;
      }
      setView(result.status === 'ok' && result.name === '' ? { ...result, name: session.name } : result);
    })();

    return () => {
      active = false;
    };
  }, [attempt, toLogin]);

  const retry = () => {
    setView({ status: 'loading' });
    setAttempt((n) => n + 1);
  };

  const name = view.status === 'ok' ? view.name : '';

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between gap-4 px-6 sm:px-8 lg:px-12 py-5 border-b border-sand-300">
        <PortalLogo variant="dark" />
        <div className="flex items-center gap-4">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => void signOut(lang)}
            className="inline-flex items-center gap-2 min-h-[44px] text-body-sm font-medium text-ink-500 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            {t('dashboard.signOut')}
          </button>
        </div>
      </header>

      <div className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 lg:py-16">
        <p className="text-body text-ink-500 min-h-[1.75rem]">
          {view.status === 'ok' && (name !== '' ? t('dashboard.welcome', { name }) : t('dashboard.welcomeAnonymous'))}
        </p>
        <h1 className="mt-1 font-display font-bold text-heading text-ink">{t('dashboard.title')}</h1>

        <div className="mt-8 lg:mt-10" aria-live="polite">
          {view.status === 'loading' && (
            <>
              <p className="sr-only">{t('dashboard.loading')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <SystemTileSkeleton />
                <SystemTileSkeleton />
                <SystemTileSkeleton />
              </div>
            </>
          )}

          {view.status === 'ok' && view.systems.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {view.systems.map((system) => (
                <li key={system.id} className="flex flex-col [&>a]:flex-1">
                  <SystemTile system={system} />
                </li>
              ))}
            </ul>
          )}

          {view.status === 'ok' && view.systems.length === 0 && (
            <div className="max-w-xl p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
              <p className="text-body text-ink leading-relaxed">
                {t('dashboard.noAccess', { email: ACCESS_CONTACT })}
              </p>
              <a
                href={`mailto:${ACCESS_CONTACT}`}
                className="mt-4 inline-flex min-h-[44px] items-center text-body-sm font-medium text-steel hover:text-steel-600 link-underline"
              >
                {ACCESS_CONTACT}
              </a>
            </div>
          )}

          {view.status === 'overage' && (
            <p role="alert" className="max-w-xl p-6 text-body text-ink bg-sand-200/50 border border-sand-300 rounded-sm">
              {t('dashboard.overage')}
            </p>
          )}

          {view.status === 'error' && (
            <div role="alert" className="max-w-xl p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
              <p className="text-body text-ink">{t('dashboard.error')}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 inline-flex items-center justify-center min-h-[44px] px-6 bg-carbon text-porcelain text-body-sm font-medium rounded-sm hover:bg-carbon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel transition-colors"
              >
                {t('dashboard.retry')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
