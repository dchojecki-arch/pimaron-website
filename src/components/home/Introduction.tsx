import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images, srcSetFor } from '@/config/images';

export default function Introduction() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const competencies = t('intro.competencies', { returnObjects: true }) as string[];

  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-6">
            <span className="eyebrow text-ink-500">{t('intro.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-ink max-w-[16ch]">
              {t('intro.headline')}
            </h2>
            <p className="mt-6 text-body-lg text-ink-500 max-w-[60ch]">{t('intro.body')}</p>

            <div className="mt-10">
              <span className="text-caption uppercase tracking-[0.16em] text-ink-500 font-medium">
                {t('intro.competenciesLabel')}
              </span>
              <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 border-t border-line">
                {Array.isArray(competencies) &&
                  competencies.map((item, i) => (
                    <li
                      key={item}
                      style={{ transitionDelay: isVisible ? `${200 + i * 70}ms` : '0ms' }}
                      className={`flex items-baseline gap-4 py-4 border-b border-line sm:odd:pr-6 sm:even:pl-6 sm:even:border-l transition-[opacity,transform] duration-reveal ease-premium ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                    >
                      <span className="font-mono text-caption text-steel-600 tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-body font-medium text-ink">{item}</span>
                    </li>
                  ))}
              </ol>
            </div>
          </div>

          <figure className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-lg bg-sand-200">
              <img
                src={images.qualityPersonnel}
                srcSet={srcSetFor(images.qualityPersonnel)}
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt={t('intro.imageAlt')}
                width={1600}
                height={2000}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover transition-[opacity,transform] duration-[1200ms] ease-premium ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/50 via-transparent to-transparent" aria-hidden="true" />
              {[
                'top-4 left-4 border-t border-l origin-top-left',
                'top-4 right-4 border-t border-r origin-top-right',
                'bottom-4 left-4 border-b border-l origin-bottom-left',
                'bottom-4 right-4 border-b border-r origin-bottom-right',
              ].map((pos, i) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  style={{ transitionDelay: isVisible ? `${500 + i * 70}ms` : '0ms' }}
                  className={`absolute w-6 h-6 border-porcelain/70 transition-[opacity,transform] duration-reveal ease-premium ${pos} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                />
              ))}
              <figcaption className="absolute bottom-8 left-8 right-8 flex items-center gap-3 text-porcelain">
                <span className="w-2 h-2 rounded-full bg-ice" aria-hidden="true" />
                <span className="text-caption-lg font-medium tracking-wide">{t('intro.imageTag')}</span>
                <span className="ml-auto font-mono text-caption text-porcelain/80">ISO 9001</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}
