import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import { trackEvent } from '@/lib/analytics';

export default function FinalCta() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-carbon relative overflow-hidden">
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-8">
            <span className="eyebrow text-porcelain/75">{t('finalCta.overline')}</span>
            <h2 className="mt-5 text-display-lg font-display font-bold text-porcelain max-w-[18ch]">
              {t('finalCta.headline')}
            </h2>
            <p className="mt-6 text-body-lg text-porcelain/80 max-w-[56ch]">{t('finalCta.body')}</p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-4 lg:items-stretch">
            <Button
              to={`${getPathForPage('contact', lang)}?form=project`}
              variant="ice"
              magnetic
              onClick={() => trackEvent('project_cta_click', { cta_location: 'final_cta' })}
            >
              {t('finalCta.primaryCta')}
              <ArrowRight className="ml-2 w-4 h-4 btn-arrow" aria-hidden="true" />
            </Button>
            <Button
              to={getPathForPage('contact', lang)}
              variant="outline"
              className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70"
            >
              {t('finalCta.secondaryCta')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
