import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';

import ServiceHero from '@/components/services/ServiceHero';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function AutomotivePage() {
  const { t } = useTranslation(['industries', 'common']);
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('industries:title'), path: getPathForPage('industries', lang) },
    { label: t('industries:automotive.title') },
  ];

  const hero = t('industries:automotive.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const audience = t('industries:automotive.audience', { returnObjects: true }) as {
    overline: string; headline: string;
    items: { label: string; description: string }[];
  };
  const sections = t('industries:automotive.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const crossLinks = t('industries:automotive.crossLinks', { returnObjects: true }) as {
    pageId: 'residentEngineering' | 'qualityControl' | 'sortingInspection'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.automotive}
        breadcrumbs={breadcrumbs}
      />

      <section className="py-section-lg bg-sand-200">
        <Container>
          <div ref={ref} className={`max-w-2xl mb-12 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
            <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
              {audience.overline}
            </span>
            <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink">
              {audience.headline}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audience.items.map((item, i) => (
              <div
                key={i}
                className="bg-porcelain-100 border border-sand-300 rounded-lg p-6 lg:p-8 flex flex-col gap-3"
              >
                <h3 className="text-heading-sm font-display font-semibold text-ink uppercase tracking-wide">
                  {item.label}
                </h3>
                <p className="text-body-sm text-ink-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ServiceSectionGrid
        overline={t('industries:automotive.title')}
        items={sections}
        columns={2}
        background="porcelain"
      />

      <ServiceCta
        title={t('industries:automotive.hero.headline')}
        body={t('industries:automotive.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
