import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { clientPortalAuthEnabled } from '@/config/site';
import PortalLogo from '@/components/portal/PortalLogo';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

export default function PortalForgotPasswordPage() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-sand-300">
        <PortalLogo variant="dark" />
        <LanguageSwitcher />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div>
            <h1 className="font-display font-bold text-heading text-ink leading-tight">
              {t('portal:forgotPassword.title')}
            </h1>
            <p className="mt-2 text-body text-ink-500 leading-relaxed">
              {t('portal:forgotPassword.description')}
            </p>
          </div>

          {!clientPortalAuthEnabled ? (
            <div className="flex flex-col gap-4 p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
              <p className="text-body-sm text-ink-500 leading-relaxed">
                {t('portal:forgotPassword.authDisabled')}
              </p>
              <Link
                to={getPathForPage('portalLogin', lang)}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
              >
                {t('portal:forgotPassword.backToLogin')}
              </Link>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label htmlFor="fp-email" className="text-body-sm font-medium text-ink">
                  {t('portal:forgotPassword.email')}
                </label>
                <input
                  id="fp-email"
                  type="email"
                  placeholder={t('portal:forgotPassword.emailPlaceholder')}
                  className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
              >
                {t('portal:forgotPassword.submit')}
              </button>
              <Link
                to={getPathForPage('portalLogin', lang)}
                className="text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
              >
                {t('portal:forgotPassword.backToLogin')}
              </Link>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
