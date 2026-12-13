import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';

export default function ExperienceIntroduction() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <Section background="porcelain" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Text column ~55% */}
            <div className="lg:col-span-7">
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium mb-4 stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('experience.eyebrow')}
              </span>

              <h2
                className={`text-heading-lg font-display font-bold text-ink leading-tight max-w-3xl stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('experience.headline')}
              </h2>

              <div className="mt-8 space-y-6">
                <p
                  className={`text-body-lg text-ink-500 max-w-prose leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
                >
                  {t('experience.body1')}
                </p>

                <p
                  className={`text-body-lg text-ink-500 max-w-prose leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
                >
                  {t('experience.body2')}
                </p>

                <blockquote
                  className={`border-l-2 border-steel pl-6 my-8 stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}
                >
                  <p className="text-heading-sm font-display font-semibold text-ink italic">
                    {t('experience.quote')}
                  </p>
                </blockquote>

                <p
                  className={`text-body-lg text-ink-500 max-w-prose leading-relaxed stagger-6 ${visible ? 'reveal-visible' : 'reveal-init'}`}
                >
                  {t('experience.body3')}
                </p>
              </div>
            </div>

            {/* Image column ~45% */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div
                className={`quality-image rounded-lg ${visible ? 'is-visible' : ''}`}
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={images.qualityExperience}
                  alt={t('experience.imageAlt', { defaultValue: 'Specjalista kontroli jakości w środowisku przemysłowym' })}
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
