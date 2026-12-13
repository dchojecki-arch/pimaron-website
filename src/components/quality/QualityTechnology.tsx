import { useTranslation } from 'react-i18next';
import {
  BarChart3,
  Camera,
  Link2,
  Ruler,
  LayoutDashboard,
  AlertTriangle,
} from 'lucide-react';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';

const icons = [BarChart3, Camera, Link2, Ruler, LayoutDashboard, AlertTriangle];

interface TechArea {
  title: string;
  description: string;
}

export default function QualityTechnology() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  const areas = t('technology.areas', { returnObjects: true }) as TechArea[];

  return (
    <Section background="white" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Text column */}
            <div className="lg:col-span-7">
              <span
                className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('technology.eyebrow')}
              </span>
              <h2
                className={`mt-4 text-heading-lg md:text-display font-display font-bold text-ink stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('technology.headline')}
              </h2>
              <p
                className={`mt-6 text-body text-ink-500 leading-relaxed stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('technology.body1')}
              </p>
              <p
                className={`mt-4 text-body text-ink-500 leading-relaxed stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {t('technology.body2')}
              </p>
            </div>

            {/* Image column */}
            <div className="lg:col-span-5">
              <div
                className={`quality-image rounded-lg ${visible ? 'is-visible' : ''}`}
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={images.qualityTech}
                  alt={t('technology.imageAlt', { defaultValue: 'Kontrola wymiarowa komponentu przemysłowego' })}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="rounded-lg"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {Array.isArray(areas) &&
              areas.map((area, i) => {
                const Icon = icons[i] ?? BarChart3;
                return (
                  <div
                    key={i}
                    className="bg-porcelain border border-sand-300 rounded-lg p-6 transition-all duration-300 hover:border-steel/40 hover:shadow-sm"
                    style={{
                      transitionDelay: visible ? `${i * 80}ms` : '0ms',
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateY(0)' : 'translateY(12px)',
                    }}
                  >
                    <Icon className="w-8 h-8 text-steel mb-4" aria-hidden="true" />
                    <h3 className="text-heading-sm font-display font-semibold text-ink">
                      {area.title}
                    </h3>
                    <p className="text-body-sm text-ink-500 leading-relaxed mt-2">
                      {area.description}
                    </p>
                  </div>
                );
              })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
