import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Lock, ArrowRight, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getPathForPage } from '@/config/routes';
import { serviceNavItems } from '@/config/serviceNav';
import type { PageId } from '@/types/routes';
import Button from '@/components/common/Button';
import Logo from '@/components/common/Logo';
import LanguageSwitcher from './LanguageSwitcher';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems: { pageId: PageId; labelKey: string }[] = [
  { pageId: 'services', labelKey: 'nav.services' },
  { pageId: 'industries', labelKey: 'nav.industries' },
  { pageId: 'about', labelKey: 'nav.about' },
  { pageId: 'quality', labelKey: 'nav.quality' },
  { pageId: 'careers', labelKey: 'nav.careers' },
  { pageId: 'contact', labelKey: 'nav.contact' },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { t } = useTranslation(['navigation', 'common', 'services']);
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      previouslyFocused.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    onCloseRef.current();
    setServicesOpen(false);
  }, [location.pathname]);

  const currentLang = location.pathname.split('/')[1] as 'en' | 'de' | 'pl';
  const stagger = (i: number) => ({ transitionDelay: isOpen ? `${120 + i * 50}ms` : '0ms' });
  const itemClass = `motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
    isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
  }`;

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-[110] xl:hidden ${isOpen ? 'visible' : 'invisible pointer-events-none'} motion-safe:transition-[visibility] motion-safe:duration-hover`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label={t('navigation:menu.open')}
    >
      <div
        className={`absolute inset-0 bg-carbon/60 backdrop-blur-sm motion-safe:transition-opacity motion-safe:duration-hover ease-premium ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-porcelain shadow-2xl flex flex-col overflow-y-auto overscroll-contain motion-safe:transition-transform motion-safe:duration-reveal ease-premium ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-sand-300">
          <Logo variant="dark" />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            className="group min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 text-ink hover:text-ink-500 transition-colors duration-micro"
            aria-label={t('navigation:menu.close')}
          >
            <X className="w-6 h-6 motion-safe:transition-transform motion-safe:duration-hover ease-premium group-hover:rotate-90" />
          </button>
        </div>
        <nav className="flex-1 px-6 py-4" aria-label="Mobile navigation">
          <ul className="flex flex-col">
            {navItems.map((item, i) =>
              item.pageId === 'services' ? (
                <li key={item.pageId} className={`border-b border-sand-200 ${itemClass}`} style={stagger(i)}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={getPathForPage(item.pageId, currentLang)}
                      className="flex-1 flex items-center min-h-[52px] py-3 text-body-lg font-medium text-ink hover:text-steel-600 transition-colors duration-micro"
                      onClick={onClose}
                    >
                      {t(item.labelKey as never)}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services-list"
                      aria-label={t('navigation:nav.allServices')}
                      className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-ink-500 hover:text-ink"
                    >
                      <ChevronDown
                        className={`w-5 h-5 motion-safe:transition-transform motion-safe:duration-hover ease-premium ${servicesOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <div
                    className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-hover ease-premium ${
                      servicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <ul id="mobile-services-list" className="overflow-hidden flex flex-col" hidden={!servicesOpen}>
                      {serviceNavItems.map(({ pageId, icon: Icon }) => (
                        <li key={pageId}>
                          <Link
                            to={getPathForPage(pageId, currentLang)}
                            onClick={onClose}
                            className="flex items-center gap-3 min-h-[44px] py-2 pl-1 text-body text-ink-600 hover:text-ink transition-colors duration-micro"
                          >
                            <Icon className="w-4 h-4 text-steel-600 flex-shrink-0" aria-hidden="true" />
                            {t(`services:${pageId}.title` as never)}
                          </Link>
                        </li>
                      ))}
                      <li className="h-3" aria-hidden="true" />
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.pageId} className={itemClass} style={stagger(i)}>
                  <Link
                    to={getPathForPage(item.pageId, currentLang)}
                    className="flex items-center min-h-[52px] py-3 text-body-lg font-medium text-ink hover:text-steel-600 transition-colors duration-micro border-b border-sand-200"
                    onClick={onClose}
                  >
                    {t(item.labelKey as never)}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className={`px-6 py-6 border-t border-sand-300 flex flex-col gap-3 ${itemClass}`} style={stagger(navItems.length)}>
          <Button to={`${getPathForPage('contact', currentLang)}?form=project`} variant="primary" fullWidth>
            {t('common:startProject')}
            <ArrowRight className="ml-2 w-4 h-4 btn-arrow" aria-hidden="true" />
          </Button>
          <Link
            to={`/${currentLang}/portal/login`}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] text-body-sm font-medium text-ink-500 hover:text-ink transition-colors duration-micro"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            {t('common:clientPortal')}
          </Link>
          <div className="pt-3 border-t border-sand-200 flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
}
