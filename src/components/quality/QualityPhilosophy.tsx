import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface Pillar {
  number: string;
  title: string;
  description: string;
}

export default function QualityPhilosophy() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  const pillars = t('philosophy.pillars', { returnObjects: true }) as Pillar[];

  return (
    <Section background="white" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          {/* Eyebrow */}
          <span
            className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium mb-4 stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('philosophy.eyebrow')}
          </span>

          {/* Headline */}
          <h2
            className={`text-heading-lg font-display font-bold text-ink leading-tight max-w-3xl stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('philosophy.headline')}
          </h2>

          {/* Body paragraphs */}
          <p
            className={`mt-6 text-body-lg text-ink-500 max-w-prose leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('philosophy.body1')}
          </p>
          <p
            className={`mt-4 text-body-lg text-ink-500 max-w-prose leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('philosophy.body2')}
          </p>

          {/* Pillars grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {Array.isArray(pillars) &&
              pillars.map((pillar, index) => (
                <div
                  key={index}
                  className={`border border-sand-300 rounded-lg p-6 lg:p-8 stagger-${Math.min(index + 1, 6)} ${visible ? 'reveal-visible' : 'reveal-init'}`}
                >
                  {/* Number */}
                  <span className="font-mono text-caption text-steel tracking-[0.15em] font-medium">
                    {pillar.number}
                  </span>

                  {/* Title */}
                  <h3 className="text-heading-sm font-display font-semibold text-ink mt-2">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body-sm text-ink-500 leading-relaxed mt-3">
                    {pillar.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
