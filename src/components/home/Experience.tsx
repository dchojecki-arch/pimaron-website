import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

export default function Experience() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-section bg-carbon overflow-hidden">
      <span className="absolute top-0 inset-x-0 h-px bg-line-dark" aria-hidden="true" />
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-7">
            <span className="eyebrow text-porcelain/75">{t('experience.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-porcelain max-w-[18ch]">
              {t('experience.headline')}
            </h2>
          </div>
          <p className="lg:col-span-5 text-body-lg text-porcelain/80 max-w-[52ch] lg:pb-2">
            {t('experience.body')}
          </p>
        </div>
      </Container>
    </section>
  );
}
