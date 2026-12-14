import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import { images, srcSetFor } from '@/config/images';

const MARKERS = ['OEM', 'Tier 1'];

const POINTS = [
  { key: 'surface', x: 26, y: 36 },
  { key: 'visual', x: 50, y: 24 },
  { key: 'dimensional', x: 72, y: 50 },
  { key: 'fqc', x: 38, y: 66 },
  { key: 'rework', x: 84, y: 28 },
] as const;

type PointKey = (typeof POINTS)[number]['key'];

export default function Automotive() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const [gridRef, gridVisible] = useReveal<HTMLDivElement>();
  const [figRef, figVisible] = useReveal<HTMLDivElement>({ threshold: 0.35 });
  const [activePoint, setActivePoint] = useState<PointKey | null>(null);

  const raw = t('automotive.capabilities', { returnObjects: true });
  const capabilities = Array.isArray(raw) ? (raw as string[]) : [];

  return (
    <section className="py-section-lg bg-porcelain overflow-hidden">
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-5">
            <span className="eyebrow text-ink-500">{t('automotive.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-ink max-w-[16ch]">
              {t('automotive.headline')}
            </h2>
            <p className="mt-6 text-body-lg text-ink-500 max-w-[56ch]">{t('automotive.body')}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {MARKERS.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-2 h-8 px-3 rounded-sm border border-line bg-porcelain-100 font-mono text-caption-lg text-ink"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-steel" aria-hidden="true" />
                  {m}
                </span>
              ))}
            </div>
            <Link
              to={getPathForPage('automotive', lang)}
              className="group mt-8 inline-flex items-center gap-2 text-body-sm font-semibold text-ink transition-colors duration-fast hover:text-steel-600"
            >
              {t('automotive.cta')}
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div ref={figRef} className="lg:col-span-7">
            <figure
              className={`relative aspect-[16/10] rounded-lg overflow-hidden bg-carbon mask-reveal-${figVisible ? 'visible' : 'init'}`}
              onKeyDown={(e) => e.key === 'Escape' && setActivePoint(null)}
            >
              <img
                src={images.automotive}
                srcSet={srcSetFor(images.automotive)}
                sizes="(max-width: 1023px) 100vw, 50vw"
                alt={t('automotive.imageAlt')}
                width={1600}
                height={1000}
                className={`w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-[1200ms] ease-premium ${
                  figVisible ? 'scale-100' : 'scale-[1.04]'
                }`}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-carbon/65 via-carbon/20 to-carbon/10" aria-hidden="true" />
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <span
                  className={`absolute left-[6%] right-[6%] top-1/2 h-px bg-porcelain/25 origin-left motion-safe:transition-transform motion-safe:duration-hero ease-premium ${
                    figVisible ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ transitionDelay: '300ms' }}
                />
                <span
                  className={`absolute top-[10%] bottom-[10%] left-1/2 w-px bg-porcelain/25 origin-top motion-safe:transition-transform motion-safe:duration-hero ease-premium ${
                    figVisible ? 'scale-y-100' : 'scale-y-0'
                  }`}
                  style={{ transitionDelay: '400ms' }}
                />
                {['top-4 left-4 border-t border-l', 'top-4 right-4 border-t border-r', 'bottom-14 left-4 border-b border-l', 'bottom-14 right-4 border-b border-r'].map(
                  (pos, i) => (
                    <span
                      key={pos}
                      className={`absolute w-6 h-6 border-porcelain/60 ${pos} motion-safe:transition-opacity motion-safe:duration-reveal ${
                        figVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ transitionDelay: `${500 + i * 60}ms` }}
                    />
                  ),
                )}
                <span className="absolute top-5 left-12 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-porcelain/80">
                  {t('automotive.inspection.label')}
                </span>
              </div>
              <div className={`scan-sweep motion-reduce:hidden ${figVisible ? 'is-active' : ''}`} aria-hidden="true" />

              {POINTS.map((p, i) => {
                const isActive = activePoint === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setActivePoint(isActive ? null : p.key)}
                    aria-pressed={isActive}
                    aria-controls="inspection-detail"
                    aria-label={t(`automotive.inspection.points.${p.key}.title` as never)}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                      figVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                    }`}
                    style={{ left: `${p.x}%`, top: `${p.y}%`, transitionDelay: figVisible ? `${900 + i * 90}ms` : '0ms' }}
                  >
                    <span
                      className={`absolute w-7 h-7 rounded-full border transition-[transform,border-color] duration-hover ease-premium ${
                        isActive ? 'border-ice scale-110' : 'border-porcelain/60 group-hover:border-porcelain group-hover:scale-110'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-micro ${isActive ? 'bg-ice' : 'bg-porcelain'}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`hidden md:block absolute whitespace-nowrap font-mono text-[0.625rem] uppercase tracking-[0.12em] text-porcelain/85 bg-carbon/55 px-1.5 py-0.5 rounded-sm ${
                        p.x > 60 ? 'right-full mr-1' : 'left-full ml-1'
                      }`}
                    >
                      {t(`automotive.inspection.points.${p.key}.title` as never)}
                    </span>
                  </button>
                );
              })}

              <figcaption className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 font-mono text-caption text-porcelain/85">
                <span>{t('automotive.overline')}</span>
                <span>OEM · Tier 1</span>
              </figcaption>
            </figure>

            <div id="inspection-detail" aria-live="polite" className="mt-3 min-h-[3.5rem] rounded-md border border-line bg-porcelain-100 px-4 py-3">
              {activePoint ? (
                <p className="text-body-sm text-ink-600">
                  <span className="font-semibold text-ink">{t(`automotive.inspection.points.${activePoint}.title` as never)}</span>
                  {' — '}
                  {t(`automotive.inspection.points.${activePoint}.text` as never)}
                </p>
              ) : (
                <p className="text-body-sm text-ink-500">{t('automotive.inspection.hint')}</p>
              )}
            </div>
            <p className="mt-2 text-caption text-ink-500">{t('automotive.inspection.disclaimer')}</p>
          </div>
        </div>

        <div ref={gridRef} className={`mt-12 md:mt-16 ${gridVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.16em] text-ink-500 font-medium">
            {t('automotive.capabilitiesLabel')}
          </span>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
            {capabilities.map((cap, i) => (
              <li
                key={cap}
                className={`flex items-baseline gap-4 px-5 py-5 border-r border-b border-line bg-porcelain transition-colors duration-hover hover:bg-porcelain-100 motion-safe:transition-[opacity,transform,background-color] ease-premium ${
                  gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: gridVisible ? `${i * 50}ms` : '0ms' }}
              >
                <span className="font-mono text-caption text-steel-600 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-body font-medium text-ink">{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
