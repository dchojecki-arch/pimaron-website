import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { PageId } from '@/types/routes';
import Button from '@/components/common/Button';
import Logo from '@/components/common/Logo';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';
import ServicesMenu from './ServicesMenu';
import { trackEvent } from '@/lib/analytics';

const navItems: { pageId: PageId; labelKey: string }[] = [
  { pageId: 'services', labelKey: 'nav.services' },
  { pageId: 'industries', labelKey: 'nav.industries' },
  { pageId: 'about', labelKey: 'nav.about' },
  { pageId: 'quality', labelKey: 'nav.quality' },
  { pageId: 'careers', labelKey: 'nav.careers' },
  { pageId: 'contact', labelKey: 'nav.contact' },
];

export default function Header() {
  const { t } = useTranslation(['navigation', 'common']);
  const lang = useCurrentLanguage();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setIsScrolled(window.scrollY > 24);
    };
    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const isActive = (pageId: PageId) =>
    location.pathname === getPathForPage(pageId, lang) ||
    (pageId !== 'home' && location.pathname.startsWith(`${getPathForPage(pageId, lang)}`));

  return (
    <>
      <header
        data-compact={isScrolled || undefined}
        className={`site-header sticky top-0 z-[100] h-[76px] border-b motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-hover ease-premium ${
          isScrolled ? 'bg-porcelain/[0.97] backdrop-blur-md border-mist shadow-header' : 'bg-porcelain/95 backdrop-blur-md border-transparent'
        }`}
      >
        <div className="site-header-inner mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 h-full flex items-center justify-between gap-4">
          <div className="site-header-logo flex-shrink-0">
            <Logo variant="dark" />
          </div>

          <nav className="hidden xl:flex items-center gap-6 h-full" aria-label="Main navigation">
            {navItems.map((item) =>
              item.pageId === 'services' ? (
                <ServicesMenu key={item.pageId} lang={lang} active={isActive('services')} />
              ) : (
                <Link
                  key={item.pageId}
                  to={getPathForPage(item.pageId, lang)}
                  className={`text-[0.875rem] font-medium tracking-wide transition-colors duration-micro link-underline whitespace-nowrap ${
                    isActive(item.pageId) ? 'text-ink is-active' : 'text-ink-500 hover:text-ink'
                  }`}
                  aria-current={isActive(item.pageId) ? 'page' : undefined}
                >
                  {t(item.labelKey as never)}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden xl:flex items-center gap-4 flex-shrink-0">
            <Link
              to={`/${lang}/portal/login`}
              onClick={() => trackEvent('portal_click', { cta_location: 'header' })}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[0.8125rem] font-medium text-ink-500 hover:text-ink transition-colors whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              {t('common:clientPortal')}
            </Link>
            <span className="w-px h-6 bg-mist" aria-hidden="true" />
            <LanguageSwitcher compact />
            <Button
              to={`${getPathForPage('contact', lang)}?form=project`}
              variant="primary"
              className="!px-5"
              onClick={() => trackEvent('project_cta_click', { cta_location: 'header' })}
            >
              {t('common:startProject')}
              <ArrowRight className="ml-2 w-4 h-4 btn-arrow" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            className={`hamburger xl:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 p-2 text-ink ${
              isMobileMenuOpen ? 'is-open' : ''
            }`}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label={t('navigation:menu.open')}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="hamburger-box" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
    </>
  );
}
