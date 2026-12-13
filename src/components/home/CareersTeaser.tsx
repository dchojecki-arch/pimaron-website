import { ArrowRight, Briefcase } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';

export default function CareersTeaser() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section bg-porcelain">
      <Container>
        <div
          ref={ref}
          className={`relative rounded-lg border border-line bg-sand-100 p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 ${
            isVisible ? 'reveal-visible' : 'reveal-init'
          }`}
        >
          <span className="w-12 h-12 rounded-md border border-line bg-porcelain flex items-center justify-center text-ink flex-shrink-0" aria-hidden="true">
            <Briefcase className="w-5 h-5" />
          </span>
          <div className="flex-1 min-w-0">
            <span className="text-caption uppercase tracking-[0.16em] text-ink-500 font-medium">{t('careers.overline')}</span>
            <h2 className="mt-2 text-heading font-display font-semibold text-ink">{t('careers.headline')}</h2>
            <p className="mt-2 text-body text-ink-500 max-w-[65ch]">{t('careers.body')}</p>
          </div>
          <Link
            to={getPathForPage('careers', lang)}
            className="group inline-flex items-center gap-2 min-h-[44px] text-body-sm font-semibold text-ink transition-colors duration-fast hover:text-steel-600 flex-shrink-0"
          >
            {t('careers.cta')}
            <ArrowRight className="w-4 h-4 transition-transform duration-fast group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
