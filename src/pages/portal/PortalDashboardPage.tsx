import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, LogOut } from 'lucide-react';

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
    <div className="flex flex-1 flex-col">
      <header className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-8 lg:px-12">
        <div className="pg portal-tile flex items-center justify-between gap-4 py-2.5 pl-5 pr-2.5">
          <PortalLogo variant="dark" />
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher compact />
            <button type="button" onClick={() => void signOut(lang)} className="portal-btn-glass">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {t('dashboard.signOut')}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <section className="pg-ink portal-card portal-rise overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
          <p className="portal-on-ink-muted min-h-[1.6rem] text-[1.0625rem]">
            {view.status === 'ok' && (name !== '' ? t('dashboard.welcome', { name }) : t('dashboard.welcomeAnonymous'))}
          </p>
          <h1 className="mt-1 text-[length:var(--p-step-title)] font-extrabold leading-[1.08]">
            {t('dashboard.title')}
          </h1>
          <p className="pg-chip mt-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            {t('dashboard.hint')}
          </p>
        </section>

        <div className="mt-5" aria-live="polite">
          {view.status === 'loading' && (
            <>
              <p className="sr-only">{t('dashboard.loading')}</p>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <SystemTileSkeleton />
                <SystemTileSkeleton />
                <SystemTileSkeleton />
              </div>
            </>
          )}

          {view.status === 'ok' && view.systems.length > 0 && (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {view.systems.map((system, index) => (
                <li key={system.id}>
                  <SystemTile system={system} index={index} />
                </li>
              ))}
            </ul>
          )}

          {view.status === 'ok' && view.systems.length === 0 && (
            <div className="pg portal-tile portal-rise max-w-xl p-6">
              <p className="leading-relaxed">{t('dashboard.noAccess', { email: ACCESS_CONTACT })}</p>
              <a href={`mailto:${ACCESS_CONTACT}`} className="portal-link mt-3 inline-flex min-h-[44px] items-center">
                {ACCESS_CONTACT}
              </a>
            </div>
          )}

          {view.status === 'overage' && (
            <div className="pg portal-tile portal-rise max-w-xl p-6">
              <p role="alert" className="portal-notice">
                {t('dashboard.overage')}
              </p>
            </div>
          )}

          {view.status === 'error' && (
            <div role="alert" className="pg portal-tile portal-rise flex max-w-xl flex-col items-start gap-4 p-6">
              <p className="font-medium">{t('dashboard.error')}</p>
              <button type="button" onClick={retry} className="portal-btn">
                {t('dashboard.retry')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
