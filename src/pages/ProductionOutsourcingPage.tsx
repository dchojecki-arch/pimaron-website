import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';
import { Minus, Check } from 'lucide-react';

import ServiceHero from '@/components/services/ServiceHero';
import ContentBlock from '@/components/services/ContentBlock';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function ProductionOutsourcingPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:productionOutsourcing.title') },
  ];

  const hero = t('services:productionOutsourcing.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const distinction = t('services:productionOutsourcing.distinction', { returnObjects: true }) as {
    overline: string; headline: string; body: string;
    staffAug: { title: string; description: string };
    processOutsourcing: { title: string; description: string };
  };
  const sections = t('services:productionOutsourcing.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const crossLinks = t('services:productionOutsourcing.crossLinks', { returnObjects: true }) as {
    pageId: 'qualityControl' | 'residentEngineering'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.productionOutsourcing}
        breadcrumbs={breadcrumbs}
      />

      <ContentBlock
        overline={distinction.overline}
        headline={distinction.headline}
        body={distinction.body}
        background="sand-light"
      >
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-porcelain-100 border border-sand-300 rounded-lg p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-sand-300 text-ink-500">
                <Minus className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-heading-sm font-display font-semibold text-ink">
                {distinction.staffAug.title}
              </h3>
            </div>
            <p className="text-body-sm text-ink-500 leading-relaxed">
              {distinction.staffAug.description}
            </p>
          </div>
          <div className="bg-carbon border border-carbon-700 rounded-lg p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-ice text-carbon">
                <Check className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-heading-sm font-display font-semibold text-porcelain">
                {distinction.processOutsourcing.title}
              </h3>
            </div>
            <p className="text-body-sm text-porcelain/70 leading-relaxed">
              {distinction.processOutsourcing.description}
            </p>
          </div>
        </div>
      </ContentBlock>

      <ServiceSectionGrid
        overline={t('services:productionOutsourcing.title')}
        items={sections}
        columns={2}
        background="porcelain"
      />

      <ServiceCta
        title={t('services:productionOutsourcing.hero.headline')}
        body={t('services:productionOutsourcing.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
