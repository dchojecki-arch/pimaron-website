import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';

import ServiceHero from '@/components/services/ServiceHero';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function ProductionSupportPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:productionSupport.title') },
  ];

  const hero = t('services:productionSupport.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const sections = t('services:productionSupport.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const crossLinks = t('services:productionSupport.crossLinks', { returnObjects: true }) as {
    pageId: 'productionOutsourcing' | 'qualityControl'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.productionSupport}
        breadcrumbs={breadcrumbs}
      />

      <ServiceSectionGrid
        overline={t('services:productionSupport.title')}
        items={sections}
        columns={2}
        background="sand-light"
      />

      <ServiceCta
        title={t('services:productionSupport.hero.headline')}
        body={t('services:productionSupport.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
