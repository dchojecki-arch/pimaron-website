import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { portalAuthEnabled } from '@/config/site';
import PortalLogo from '@/components/portal/PortalLogo';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import LoginForm from '@/components/portal/LoginForm';

export default function PortalLoginPage() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
        <PortalLogo variant="dark" />
        <LanguageSwitcher compact />
      </header>

      <div className="flex flex-1 items-center justify-center px-5 pb-10 pt-4 sm:px-8 lg:px-12">
        <div className="flex w-full max-w-5xl flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="portal-rise flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left">
            <p className="pg-inset rounded-full px-3.5 py-1.5 text-[0.8125rem] font-semibold text-[hsl(var(--p-link))]">
              {t('login.title')}
            </p>
            <h1 className="mt-5 text-[length:var(--p-step-display)] font-extrabold leading-[1.04]">
              {t('login.headline')}
            </h1>
            <p className="portal-muted mt-4 max-w-md text-[1.0625rem] leading-relaxed">{t('login.description')}</p>
          </div>

          <div className="flex w-full max-w-sm flex-col gap-5">
            <section
              className="pg-strong portal-card portal-rise relative overflow-hidden p-6 sm:p-7"
              style={{ '--i': 1 } as React.CSSProperties}
              aria-label={t('login.title')}
            >
              <div className="portal-sheen" aria-hidden="true" />
              <div className="relative">
                <LoginForm />
              </div>
            </section>

            {portalAuthEnabled && (
              <p
                className="pg portal-tile portal-rise px-5 py-1 text-center text-[0.875rem]"
                style={{ '--i': 2 } as React.CSSProperties}
              >
                <span className="portal-muted">{t('login.clientPrompt')}</span>{' '}
                <Link to={getPathForPage('portalRequestAccess', lang)} className="portal-link inline-block py-3">
                  {t('login.requestAccess')}
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>

      <footer className="px-5 pb-6 sm:px-8 lg:px-12">
        <Link
          to={getPathForPage('home', lang)}
          className="inline-flex min-h-[44px] items-center gap-2 text-[0.875rem] font-semibold hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('login.backToSite')}
        </Link>
      </footer>
    </div>
  );
}
