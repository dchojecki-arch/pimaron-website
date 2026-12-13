import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone, Cookie, Lock, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { serviceNavItems } from '@/config/serviceNav';
import type { PageId } from '@/types/routes';
import { siteConfig } from '@/config/site';
import Logo from '@/components/common/Logo';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import { openCookiePreferences } from '@/lib/cookiePreferences';
import { trackEvent } from '@/lib/analytics';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Aleja+Wojska+Polskiego+7%2F5+70-470+Szczecin+Poland';

interface NavItem {
  pageId: PageId;
  labelKey: string;
}

const companyItems: NavItem[] = [
  { pageId: 'about', labelKey: 'about:title' },
  { pageId: 'quality', labelKey: 'quality:title' },
  { pageId: 'industries', labelKey: 'navigation:nav.industries' },
  { pageId: 'automotive', labelKey: 'home:automotive.overline' },
  { pageId: 'contact', labelKey: 'contact:title' },
];

const legalItems: NavItem[] = [
  { pageId: 'privacy', labelKey: 'legal:privacy' },
  { pageId: 'cookies', labelKey: 'legal:cookies' },
  { pageId: 'imprint', labelKey: 'legal:imprint' },
];

const headingClass = 'text-caption uppercase tracking-[0.16em] text-porcelain/70 font-medium';
const linkClass = 'text-body-sm text-porcelain/80 hover:text-porcelain transition-colors duration-fast link-underline';

export default function Footer() {
  const { t } = useTranslation(['navigation', 'common', 'services', 'about', 'quality', 'careers', 'contact', 'legal', 'home']);
  const lang = useCurrentLanguage();
  const year = new Date().getFullYear();
  const phone: string = siteConfig.phone;
  const linkedinUrl: string = siteConfig.linkedinUrl;

  return (
    <footer className="bg-carbon text-porcelain">
      <div className="container-base py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-6 md:col-span-2 lg:row-span-2">
            <Logo variant="light" />
            <p className="text-body-sm text-porcelain/70 max-w-xs">{siteConfig.companyLegalName}</p>

            <div className="max-w-md rounded-lg border border-porcelain/10 bg-carbon-800 p-6 transition-colors duration-300 hover:border-porcelain/20">
              <span className={headingClass}>{t('contact:details.office.label')}</span>
              <h3 className="text-body font-display font-semibold text-porcelain mt-2">
                {t('contact:details.office.name')}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-ice flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <address className="text-body-sm text-porcelain/80 not-italic">
                    Aleja Wojska Polskiego 7/5<br />
                    70-470 Szczecin<br />
                    Polska
                  </address>
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-ice flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={() => trackEvent('email_click', { cta_location: 'footer' })}
                    className="text-body-sm text-porcelain/80 hover:text-porcelain transition-colors underline underline-offset-2 break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                {phone && (
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    onClick={() => trackEvent('phone_click', { cta_location: 'footer' })}
                    className="flex items-center gap-3 text-body-sm text-porcelain/80 hover:text-porcelain transition-colors"
                  >
                    <Phone className="w-5 h-5 text-ice flex-shrink-0" aria-hidden="true" />
                    {phone}
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-body-sm text-porcelain/80 hover:text-porcelain transition-colors"
                  >
                    <Linkedin className="w-5 h-5 text-ice flex-shrink-0" aria-hidden="true" />
                    LinkedIn
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-3 mt-5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() => trackEvent('email_click', { cta_location: 'footer' })}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-porcelain text-ink text-body-sm font-medium rounded-sm transition-colors hover:bg-sand-200"
                >
                  <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
                  {t('contact:details.office.emailBtn')}
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-porcelain/40 text-porcelain text-body-sm font-medium rounded-sm transition-colors hover:border-porcelain/70 hover:bg-porcelain/10"
                >
                  <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                  {t('contact:details.office.directionsBtn')}
                </a>
              </div>
            </div>
          </div>

          <nav aria-label={t('navigation:nav.services')} className="lg:col-span-3 lg:col-start-6 flex flex-col gap-4">
            <h3 className={headingClass}>{t('navigation:nav.services')}</h3>
            <ul className="flex flex-col gap-2.5">
              {serviceNavItems.map(({ pageId }) => (
                <li key={pageId}>
                  <Link to={getPathForPage(pageId, lang)} className={linkClass}>
                    {t(`services:${pageId}.title` as never)}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to={getPathForPage('services', lang)}
                  className="group inline-flex items-center gap-1.5 text-body-sm font-medium text-porcelain hover:text-ice transition-colors"
                >
                  {t('navigation:nav.allServices')}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t('navigation:footer.company')} className="lg:col-span-2 flex flex-col gap-4">
            <h3 className={headingClass}>{t('navigation:footer.company')}</h3>
            <ul className="flex flex-col gap-2.5">
              {companyItems.map((item) => (
                <li key={item.pageId}>
                  <Link to={getPathForPage(item.pageId, lang)} className={linkClass}>
                    {t(item.labelKey as never)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className={headingClass}>{t('navigation:nav.careers')}</h3>
              <Link to={getPathForPage('careers', lang)} className={linkClass}>
                {t('careers:title')}
              </Link>
            </div>
            <div className="flex flex-col gap-3 pt-6 border-t border-line-dark">
              <h3 className={headingClass}>{t('navigation:footer.portal')}</h3>
              <Link
                to={`/${lang}/portal/login`}
                onClick={() => trackEvent('portal_click', { cta_location: 'footer' })}
                className="inline-flex items-center gap-2 text-body-sm text-porcelain/80 hover:text-porcelain transition-colors duration-fast link-underline"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                {t('common:clientPortal')}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line-dark flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <p className="text-caption text-porcelain/70">
            &copy; {year} {siteConfig.companyLegalName}. {t('common:allRightsReserved')}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <nav aria-label="Legal" className="flex items-center gap-x-4 gap-y-2 flex-wrap">
              {legalItems.map((item) => (
                <Link
                  key={item.pageId}
                  to={getPathForPage(item.pageId, lang)}
                  className="text-caption text-porcelain/70 hover:text-porcelain transition-colors duration-fast"
                >
                  {t(item.labelKey as never)}
                </Link>
              ))}
              <button
                type="button"
                onClick={openCookiePreferences}
                className="inline-flex items-center gap-1.5 text-caption text-porcelain/70 hover:text-porcelain transition-colors duration-fast"
              >
                <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
                {t('legal:cookieBanner.preferences')}
              </button>
            </nav>
            <span className="hidden sm:block w-px h-5 bg-line-dark" aria-hidden="true" />
            <LanguageSwitcher dark={false} />
          </div>
        </div>
      </div>
    </footer>
  );
}
