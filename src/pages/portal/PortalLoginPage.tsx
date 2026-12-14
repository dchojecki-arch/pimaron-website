import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ShieldCheck, FolderClosed, FileBarChart } from 'lucide-react';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { images, srcSetFor } from '@/config/images';
import PortalLogo from '@/components/portal/PortalLogo';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import LoginForm from '@/components/portal/LoginForm';

const PORTAL_IMAGE = images.portalLogin;

export default function PortalLoginPage() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();

  const trustItems = [
    { icon: ShieldCheck, label: t('portal:login.trustSecure') },
    { icon: FolderClosed, label: t('portal:login.trustData') },
    { icon: FileBarChart, label: t('portal:login.trustReporting') },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left panel — image + brand (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[58%] relative overflow-hidden bg-carbon">
        <img
          src={PORTAL_IMAGE}
          srcSet={srcSetFor(PORTAL_IMAGE)}
          sizes="50vw"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/60 to-carbon/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/50 to-transparent" />

        <div className="relative flex flex-col justify-between p-12 xl:p-16 w-full">
          <div className="flex items-center justify-between">
            <PortalLogo variant="light" />
            <LanguageSwitcher dark={false} />
          </div>

          <div className="max-w-md">
            <h1 className="font-display text-porcelain font-bold text-display-sm leading-tight mb-4">
              {t('portal:login.title')}
            </h1>
            <p className="text-body-lg text-porcelain/70 leading-relaxed">
              {t('portal:login.description')}
            </p>

            <ul className="mt-10 flex flex-col gap-4">
              {trustItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-body-sm text-porcelain/80">
                  <item.icon className="w-5 h-5 text-ice flex-shrink-0" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <Link
            to={getPathForPage('home', lang)}
            className="text-body-sm text-porcelain/70 hover:text-porcelain transition-colors link-underline self-start"
          >
            {t('portal:login.backToSite')}
          </Link>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between p-6 border-b border-sand-300">
          <PortalLogo variant="dark" />
          <LanguageSwitcher />
        </div>

        <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md flex flex-col gap-6">
            <div>
              <h1 className="font-display font-bold text-heading text-ink leading-tight">
                {t('portal:login.title')}
              </h1>
              <p className="mt-2 text-body text-ink-500 leading-relaxed">
                {t('portal:login.description')}
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
