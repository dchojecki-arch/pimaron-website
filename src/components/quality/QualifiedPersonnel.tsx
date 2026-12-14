import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images, srcSetFor } from '@/config/images';

export default function QualifiedPersonnel() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  const steps = t('personnel.steps', { returnObjects: true }) as string[];

  return (
    <Section background="porcelain" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          {/* Top: text + image side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-12">
            {/* Text column */}
            <div className="lg:col-span-7">
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('personnel.eyebrow')}
              </span>
              <h2
                className={`mt-4 text-heading-lg md:text-display font-display font-bold text-ink stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
                style={{ maxWidth: '22ch', textWrap: 'balance' }}
              >
                {t('personnel.headline')}
              </h2>
              <p
                className={`mt-6 text-body text-ink-500 leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('personnel.body1')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('personnel.body2')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('personnel.body3')}
              </p>
            </div>

            {/* Image column */}
            <div className="lg:col-span-5 order-first lg:order-last">
              <div
                className={`quality-image rounded-lg ${visible ? 'is-visible' : ''}`}
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={images.qualityPersonnel}
                  srcSet={srcSetFor(images.qualityPersonnel)}
                  alt={t('personnel.imageAlt', { defaultValue: 'Specjalista PIMARON podczas kontroli jakości' })}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="rounded-lg"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>

          {Array.isArray(steps) && steps.length > 0 && (
            <ol
              className="relative mt-2 flex flex-col gap-6 lg:grid lg:gap-4"
              style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
            >
              <span
                aria-hidden="true"
                className="lg:hidden absolute left-5 top-5 bottom-5 w-px bg-sand-300"
              />
              <span
                aria-hidden="true"
                className="hidden lg:block absolute top-5 h-px bg-sand-300"
                style={{ left: `calc(50% / ${steps.length})`, right: `calc(50% / ${steps.length})` }}
              />
              <span
                aria-hidden="true"
                className="hidden lg:block absolute top-5 h-px bg-steel origin-left motion-safe:transition-transform motion-safe:duration-[1500ms] motion-safe:ease-out"
                style={{
                  left: `calc(50% / ${steps.length})`,
                  right: `calc(50% / ${steps.length})`,
                  transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                }}
              />
              {steps.map((step, i) => (
                <li key={i} className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:text-center lg:gap-3">
                  <span
                    className={`flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-body-sm font-semibold relative z-[2] bg-porcelain motion-safe:transition-colors motion-safe:duration-500 ${
                      visible ? 'border-steel text-steel' : 'border-sand-300 text-ink-500'
                    }`}
                    style={{
                      boxShadow: '0 0 0 6px var(--color-porcelain, #F7F5F0)',
                      transitionDelay: visible ? `${(i * 1500) / steps.length}ms` : '0ms',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-2 lg:pt-0 text-body-sm text-ink-500 leading-snug lg:max-w-[18ch]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {/* Footer quote */}
          <div className="mt-12 border-l-4 border-steel pl-6 max-w-2xl">
            <p className="font-display font-semibold text-ink italic text-body">
              {t('personnel.footer')}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
