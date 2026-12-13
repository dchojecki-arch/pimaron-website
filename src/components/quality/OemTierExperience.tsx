import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';

export default function OemTierExperience() {
  const { t } = useTranslation('quality');
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const areas = t('oemTier.areas', { returnObjects: true }) as string[];

  return (
    <Section background="porcelain" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left column -- text */}
            <div className="lg:col-span-7">
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium stagger-1 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('oemTier.eyebrow')}
              </span>
              <h2
                className={`mt-4 text-heading-lg md:text-display font-display font-bold text-ink stagger-2 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('oemTier.headline')}
              </h2>
              <p
                className={`mt-6 text-body text-ink-500 leading-relaxed stagger-3 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('oemTier.body1')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-4 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('oemTier.body2')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-5 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('oemTier.body3')}
              </p>

              {/* Tags */}
              <div
                className={`flex flex-wrap gap-3 mt-8 stagger-6 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {Array.isArray(areas) &&
                  areas.map((area, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-porcelain-100 border border-sand-300 rounded-sm text-body-sm text-ink font-medium transition-all duration-300"
                      style={{
                        transitionDelay: `${i * 80}ms`,
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-steel flex-shrink-0"
                        aria-hidden="true"
                      />
                      {area}
                    </span>
                  ))}
              </div>
            </div>

            {/* Right column -- image */}
            <div className="lg:col-span-5">
              <div
                className={`quality-image rounded-lg ${isVisible ? 'is-visible' : ''}`}
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={images.qualityOemSection}
                  alt={t('oemTier.imageAlt', { defaultValue: 'Nowoczesna linia produkcyjna w zakładzie przemysłowym' })}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="rounded-lg"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
