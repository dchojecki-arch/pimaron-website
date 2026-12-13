import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';
import { Check } from 'lucide-react';

import ServiceHero from '@/components/services/ServiceHero';
import ContentBlock from '@/components/services/ContentBlock';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function ResidentEngineeringPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:residentEngineering.title') },
  ];

  const hero = t('services:residentEngineering.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const whatItMeans = t('services:residentEngineering.whatItMeans', { returnObjects: true }) as {
    overline: string; headline: string; body: string;
  };
  const sections = t('services:residentEngineering.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const benefits = t('services:residentEngineering.benefits', { returnObjects: true }) as {
    overline: string; headline: string; items: string[];
  };
  const crossLinks = t('services:residentEngineering.crossLinks', { returnObjects: true }) as {
    pageId: 'qualityControl' | 'sortingInspection'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.residentEngineering}
        breadcrumbs={breadcrumbs}
      />

      <ContentBlock
        overline={whatItMeans.overline}
        headline={whatItMeans.headline}
        body={whatItMeans.body}
      >
        <p className="mt-6 text-body-sm text-ink-500 italic max-w-3xl">
          {t('services:residentEngineering.note')}
        </p>
      </ContentBlock>

      <ServiceSectionGrid
        overline={t('services:residentEngineering.title')}
        items={sections}
        columns={2}
        background="sand-light"
      />

      <section className="py-section-lg bg-porcelain">
        <div className="max-w-2xl mb-10">
          <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
            {benefits.overline}
          </span>
          <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink">
            {benefits.headline}
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {benefits.items.map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-body text-ink-600 bg-porcelain-100 border border-sand-300 rounded-lg p-4">
              <Check className="w-5 h-5 text-success flex-shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <ServiceCta
        title={t('services:residentEngineering.hero.headline')}
        body={t('services:residentEngineering.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
