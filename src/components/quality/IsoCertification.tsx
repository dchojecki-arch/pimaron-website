import { useTranslation } from 'react-i18next';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { useReveal } from '@/hooks/useReveal';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { images } from '@/config/images';

export default function IsoCertification() {
  const { t } = useTranslation('quality');
  const lang = useCurrentLanguage();
  const [ref, visible] = useReveal<HTMLDivElement>();

  const elements = t('isoCert.elements', { returnObjects: true }) as string[];

  return (
    <Section background="sand-light" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left column -- text + elements */}
            <div className="lg:col-span-7">
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('isoCert.eyebrow')}
              </span>
              <h2
                className={`mt-4 text-heading-lg md:text-display font-display font-bold text-ink stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('isoCert.headline')}
              </h2>
              <p
                className={`mt-6 text-body text-ink-500 leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('isoCert.body1')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('isoCert.body2')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('isoCert.body3')}
              </p>

              <div
                className={`mt-8 stagger-6 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <Button variant="outline" to={`${getPathForPage('contact', lang)}?subject=iso-9001`}>
                  {t('isoCert.cta')}
                </Button>
              </div>
            </div>

            {/* Right column -- image + checklist */}
            <div className="lg:col-span-5">
              <div
                className={`quality-image rounded-lg mb-8 ${visible ? 'is-visible' : ''}`}
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={images.qualityIso}
                  alt={t('isoCert.imageAlt', { defaultValue: 'Uporządkowany proces kontroli jakości w zakładzie' })}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="rounded-lg"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>

              <div className="bg-porcelain border border-sand-300 rounded-lg p-8">
                <ShieldCheck
                  className="w-12 h-12 text-steel mb-6"
                  aria-hidden="true"
                />

                <div>
                  {Array.isArray(elements) &&
                    elements.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 py-3 border-b border-sand-300 last:border-0"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-steel flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-body-sm text-ink">{item}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
