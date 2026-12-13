import { useTranslation } from 'react-i18next';
import { Factory, Users, Zap, Layers, MapPin, BadgeCheck } from 'lucide-react';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

const icons = [Factory, Users, Zap, Layers, MapPin, BadgeCheck];

export default function WhyPimaron() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const [gridRef, gridVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div
          ref={ref}
          className={`max-w-2xl ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
            {t('why.overline')}
          </span>
          <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink">
            {t('why.headline')}
          </h2>
        </div>

        <div ref={gridRef} className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand-300 border border-sand-300 rounded-lg overflow-hidden">
          {Array.from({ length: 6 }, (_, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                style={{ transitionDelay: gridVisible ? `${i * 70}ms` : '0ms' }}
                className={`bg-porcelain-100 p-6 lg:p-8 flex flex-col gap-4 group transition-[background-color,opacity] duration-reveal ease-premium hover:bg-sand-200 ${gridVisible ? 'opacity-100' : 'opacity-0'}`}
              >
                <Icon
                  className={`w-7 h-7 text-steel transition-transform duration-hover ease-premium group-hover:scale-110 ${gridVisible ? 'translate-y-0' : 'translate-y-2'}`}
                  aria-hidden="true"
                />
                <h3 className="text-heading-sm font-display font-semibold text-ink">
                  {t(`why.benefits.${i}.title` as never)}
                </h3>
                <p className="text-body-sm text-ink-500 leading-relaxed">
                  {t(`why.benefits.${i}.description` as never)}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
