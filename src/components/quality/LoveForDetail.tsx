import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';

export default function LoveForDetail() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <Section background="sand-light" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left column */}
            <div>
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('loveForDetail.eyebrow')}
              </span>
              <h2
                className={`mt-4 text-heading-lg md:text-display font-display font-bold text-ink stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('loveForDetail.headline')}
              </h2>
              <p
                className={`mt-6 text-body text-ink-500 leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('loveForDetail.body1')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('loveForDetail.body2')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('loveForDetail.body3')}
              </p>

              <div
                className={`bg-carbon text-porcelain rounded-lg p-6 mt-6 stagger-6 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <p className="text-body font-display font-semibold">
                  {t('loveForDetail.highlight')}
                </p>
              </div>
            </div>

            {/* Right column -- image with scan line */}
            <div
              className={`quality-image rounded-lg relative ${visible ? 'is-visible' : ''}`}
            >
              <img
                src={images.qualityDetail}
                alt={t('loveForDetail.imageAlt', { defaultValue: 'Precyzyjny pomiar elementu produkcyjnego' })}
                width={1600}
                height={1067}
                loading="lazy"
                className="rounded-lg"
                sizes="(max-width: 1023px) 100vw, 48vw"
              />

              <div
                className={`scan-sweep rounded-lg motion-reduce:hidden ${visible ? 'is-active' : ''}`}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
