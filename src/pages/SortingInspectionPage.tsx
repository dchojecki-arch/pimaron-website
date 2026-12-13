import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';

import ServiceHero from '@/components/services/ServiceHero';
import ServiceSectionGrid from '@/components/services/ServiceSectionGrid';
import ServiceProcess from '@/components/services/ServiceProcess';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function SortingInspectionPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:sortingInspection.title') },
  ];

  const hero = t('services:sortingInspection.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const sections = t('services:sortingInspection.sections', { returnObjects: true }) as {
    title: string; description: string;
  }[];
  const process = t('services:sortingInspection.process', { returnObjects: true }) as {
    overline: string; headline: string;
    steps: { number: string; title: string; description: string }[];
  };
  const crossLinks = t('services:sortingInspection.crossLinks', { returnObjects: true }) as {
    pageId: 'qualityControl' | 'rework'; label: string;
  }[];

  return (
    <>
      <ServiceHero
        overline={hero.overline}
        headline={hero.headline}
        body={hero.body}
        primaryCtaKey={hero.primaryCta}
        secondaryCtaKey={hero.secondaryCta}
        image={images.sortingInspection}
        breadcrumbs={breadcrumbs}
      />

      <ServiceSectionGrid
        overline={t('services:sortingInspection.title')}
        items={sections}
        columns={2}
        background="porcelain"
      />

      <ServiceProcess
        overline={process.overline}
        headline={process.headline}
        steps={process.steps}
      />

      <ServiceCta
        title={t('services:sortingInspection.hero.headline')}
        body={t('services:sortingInspection.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
