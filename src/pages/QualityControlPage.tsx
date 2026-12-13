import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';

import ServiceHero from '@/components/services/ServiceHero';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';
import { useReveal } from '@/hooks/useReveal';


export default function QualityControlPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:qualityControl.title') },
  ];

  const hero = t('services:qualityControl.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const sections = t('services:qualityControl.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const defectExamples = t('services:qualityControl.defectExamples', { returnObjects: true }) as {
    overline: string; headline: string; body: string; items: string[];
  };
  const crossLinks = t('services:qualityControl.crossLinks', { returnObjects: true }) as {
    pageId: 'rework' | 'sortingInspection'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.qualityControl}
        breadcrumbs={breadcrumbs}
      />

      <ServiceSectionGrid
        overline={t('services:qualityControl.title')}
        items={sections}
        columns={3}
        background="sand-light"
      />

      <section className="py-section-lg bg-porcelain">
        <Container>
          <div ref={ref} className={`max-w-2xl mb-8 md:mb-10 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
            <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
              {defectExamples.overline}
            </span>
            <h2
              className="mt-4 font-display font-bold text-ink"
              style={{
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                lineHeight: 1.2,
                textWrap: 'balance',
              }}
            >
              {defectExamples.headline}
            </h2>
            <p className="mt-5 text-body-lg text-ink-500" style={{ maxWidth: '62ch' }}>
              {defectExamples.body}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {defectExamples.items.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center px-4 py-2.5 bg-porcelain-100 border border-sand-300 rounded-full text-body-sm text-ink-600 font-medium"
                style={{
                  maxWidth: '100%',
                  overflowWrap: 'anywhere',
                  minHeight: '42px',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <ServiceCta
        title={t('services:qualityControl.hero.headline')}
        body={t('services:qualityControl.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
