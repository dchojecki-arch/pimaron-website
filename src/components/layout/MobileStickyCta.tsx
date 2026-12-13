import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Briefcase, ArrowRight } from 'lucide-react';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';

export default function MobileStickyCta() {
  const { t } = useTranslation('common');
  const lang = useCurrentLanguage();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  const isContactPage = location.pathname === getPathForPage('contact', lang);
  const isThankYouPage = location.pathname === getPathForPage('thankYou', lang);
  const isLegalPage = ['/privacy', '/cookies', '/imprint'].some((p) =>
    location.pathname.includes(p),
  );
  const isCareersPage = location.pathname === getPathForPage('careers', lang);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearBottom = scrolled + winHeight > docHeight - 300;
      setVisible(scrolled > 400 && !nearBottom);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isContactPage || isThankYouPage || isLegalPage || isCareersPage || !visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 xl:hidden">
      <div className="bg-carbon/95 backdrop-blur-sm border-t border-carbon-600 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex gap-2">
          <Link
            to={`${getPathForPage('contact', lang)}?form=project`}
            className="flex items-center justify-center gap-2 flex-1 min-h-[44px] bg-ice text-carbon font-sans text-body-sm font-medium tracking-wide rounded-sm transition-colors duration-fast hover:bg-ice-600"
          >
            {t('startProject')}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to={getPathForPage('careers', lang)}
            className="flex items-center justify-center gap-2 min-h-[44px] px-4 bg-transparent text-porcelain font-sans text-body-sm font-medium tracking-wide rounded-sm border border-carbon-500 transition-colors duration-fast hover:bg-carbon-700"
          >
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            {t('careers')}
          </Link>
        </div>
      </div>
    </div>
  );
}
