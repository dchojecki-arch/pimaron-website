import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { clientPortalAuthEnabled } from '@/config/site';
import PasswordField from './PasswordField';
import SecurityNotice from './SecurityNotice';

export default function LoginForm() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const formStartTime = useRef(Date.now());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientPortalAuthEnabled) return;
    // When auth is enabled, this is where the real authentication call will go.
    // Until then, no credentials are sent or stored.
    void email; void password; void remember; void formStartTime;
  };

  if (!clientPortalAuthEnabled) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
          <h3 className="text-heading-sm font-display font-semibold text-ink">
            {t('portal:login.authDisabledTitle')}
          </h3>
          <p className="text-body-sm text-ink-500 leading-relaxed">
            {t('portal:login.authDisabled')}
          </p>
        </div>
        <Link
          to={getPathForPage('portalRequestAccess', lang)}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
        >
          {t('portal:login.requestAccess')}
        </Link>
        <Link
          to={getPathForPage('home', lang)}
          className="text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
        >
          {t('portal:login.backToSite')}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="portal-email" className="text-body-sm font-medium text-ink">
          {t('portal:login.email')}<span className="text-steel" aria-hidden="true"> *</span>
        </label>
        <input
          id="portal-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('portal:login.emailPlaceholder')}
          required
          autoComplete="email"
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
      </div>

      <PasswordField
        id="portal-password"
        label={t('portal:login.password')}
        placeholder={t('portal:login.passwordPlaceholder')}
        value={password}
        onChange={setPassword}
        required
      />

      <div className="flex items-center justify-between gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="w-4 h-4 accent-steel"
          />
          <span className="text-body-sm text-ink-500">{t('portal:login.rememberMe')}</span>
        </label>
        <Link
          to={getPathForPage('portalForgotPassword', lang)}
          className="text-body-sm text-steel hover:text-steel-600 transition-colors link-underline"
        >
          {t('portal:login.forgotPassword')}
        </Link>
      </div>

      <button
        type="submit"
        className="min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
      >
        {t('portal:login.submit')}
      </button>

      <Link
        to={getPathForPage('portalRequestAccess', lang)}
        className="text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
      >
        {t('portal:login.requestAccess')}
      </Link>

      <SecurityNotice />
    </form>
  );
}
