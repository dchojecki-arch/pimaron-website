import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

const nodes = [
  { key: 'people', num: '01' },
  { key: 'process', num: '02' },
  { key: 'responsibility', num: '03' },
  { key: 'reporting', num: '04' },
] as const;

export default function Positioning() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const [gridRef, gridVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-carbon text-porcelain relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div ref={ref} className={`lg:col-span-4 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
            <span className="eyebrow text-porcelain/75">{t('positioning.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-porcelain max-w-[16ch]">
              {t('positioning.headline')}
            </h2>
            <p className="mt-6 text-body-lg text-porcelain/80 max-w-[48ch]">{t('positioning.body')}</p>
          </div>

          <div ref={gridRef} className="lg:col-span-8 relative">
            <span
              className={`sm:hidden absolute left-[19px] top-4 bottom-4 w-px bg-line-dark origin-top motion-safe:transition-transform motion-safe:duration-[1200ms] ease-premium ${
                gridVisible ? 'scale-y-100' : 'scale-y-0'
              }`}
              aria-hidden="true"
            />
            <svg
              className={`hidden sm:block absolute inset-0 w-full h-full pointer-events-none ${gridVisible ? 'is-drawn' : ''}`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {[
                [50, 50, 0, 50],
                [50, 50, 50, 0],
                [50, 50, 100, 50],
                [50, 50, 50, 100],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  pathLength={1}
                  stroke="rgb(255 255 255 / 0.16)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                  className="draw-line"
                  style={{ transitionDelay: `${300 + i * 160}ms` }}
                />
              ))}
            </svg>

            <div
              className={`hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-28 h-28 lg:w-32 lg:h-32 rounded-full border border-porcelain/20 bg-carbon items-center justify-center motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                gridVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
            >
              <span className="absolute inset-2 rounded-full border border-dashed border-porcelain/15" aria-hidden="true" />
              <span className="text-center">
                <span className="block font-display text-body-sm font-bold tracking-[0.12em] text-porcelain">PIMARON</span>
                <span className="mt-1 block text-[0.6875rem] uppercase tracking-[0.14em] text-porcelain/70">
                  {t('positioning.modelLabel')}
                </span>
              </span>
            </div>

            <ol className="relative grid grid-cols-1 sm:grid-cols-2">
              {nodes.map((item, i) => (
                <li
                  key={item.key}
                  className={`relative flex gap-5 sm:block py-5 sm:py-10 sm:px-8 lg:px-10 motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                    gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  } ${i % 2 === 0 ? 'sm:pr-20 lg:pr-24' : 'sm:pl-20 lg:pl-24'} ${i < 2 ? 'sm:pb-20' : 'sm:pt-20'}`}
                  style={{ transitionDelay: gridVisible ? `${450 + i * 160}ms` : '0ms' }}
                >
                  <span className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full border border-porcelain/25 bg-carbon flex items-center justify-center font-mono text-caption text-ice sm:mb-5">
                    {item.num}
                  </span>
                  <span className="block">
                    <h3 className="text-heading-sm font-display font-semibold text-porcelain">
                      {t(`positioning.${item.key}.title` as never)}
                    </h3>
                    <p className="mt-2 text-body-sm text-porcelain/80 max-w-[38ch]">
                      {t(`positioning.${item.key}.description` as never)}
                    </p>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
