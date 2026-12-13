import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getPathForPage } from '@/config/routes';
import { serviceNavItems } from '@/config/serviceNav';
import type { LanguageCode } from '@/types/routes';

interface ServicesMenuProps {
  lang: LanguageCode;
  active: boolean;
}

export default function ServicesMenu({ lang, active }: ServicesMenuProps) {
  const { t } = useTranslation(['navigation', 'services']);
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      ref={wrapperRef}
      className="relative h-full flex items-center"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="flex items-center gap-0.5">
        <Link
          to={getPathForPage('services', lang)}
          className={`text-[0.875rem] font-medium tracking-wide transition-colors duration-150 link-underline whitespace-nowrap ${
            active || open ? 'text-ink' : 'text-ink-500 hover:text-ink'
          }`}
          aria-current={active ? 'page' : undefined}
        >
          {t('navigation:nav.services')}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="services-menu-panel"
          aria-label={t('navigation:nav.allServices')}
          className="w-7 h-9 -mr-1 flex items-center justify-center rounded-sm text-ink-500 hover:text-ink transition-colors"
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        id="services-menu-panel"
        className={`absolute left-1/2 top-full pt-3 w-[min(720px,calc(100vw-48px))] -translate-x-1/2 transition-[opacity,transform] duration-200 ease-out-soft ${
          open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-1 invisible pointer-events-none'
        }`}
      >
        <div className="bg-porcelain-100 border border-line rounded-lg shadow-menu overflow-hidden">
          <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4">
            <span className="eyebrow text-ink-500">{t('navigation:nav.servicesOverview')}</span>
          </div>
          <ul className="grid grid-cols-2 gap-1 px-3 pb-3">
            {serviceNavItems.map(({ pageId, icon: Icon }) => {
              const href = getPathForPage(pageId, lang);
              const isCurrent = location.pathname === href;
              return (
                <li key={pageId} className="min-w-0">
                  <Link
                    to={href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`group/item flex items-start gap-3.5 rounded-md p-3 transition-colors duration-150 ${
                      isCurrent ? 'bg-sand-100' : 'hover:bg-sand-100 focus-visible:bg-sand-100'
                    }`}
                  >
                    <span className="flex-shrink-0 w-10 h-10 rounded-md border border-line bg-porcelain flex items-center justify-center text-ink transition-colors group-hover/item:border-steel group-hover/item:text-steel-600">
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-body-sm font-semibold text-ink font-display leading-snug">
                        {t(`services:${pageId}.title` as never)}
                      </span>
                      <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-500 line-clamp-2">
                        {t(`services:${pageId}.description` as never)}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="px-6 py-4 bg-sand-100 border-t border-line-subtle">
            <Link
              to={getPathForPage('services', lang)}
              className="group/all inline-flex items-center gap-2 text-body-sm font-medium text-ink hover:text-steel-600 transition-colors"
            >
              {t('navigation:nav.allServices')}
              <ArrowRight className="w-4 h-4 transition-transform group-hover/all:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
