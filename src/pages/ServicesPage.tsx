import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';

import Container from '@/components/common/Container';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ServiceCard from '@/components/services/ServiceCard';
import ServiceCta from '@/components/services/ServiceCta';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';
import type { PageId } from '@/types/routes';

interface ServiceEntry {
  pageId: PageId;
  number: string;
  image: string;
  alt: string;
}

const services: ServiceEntry[] = [
  {
    pageId: 'residentEngineering',
    number: '01',
    image: images.residentEngineeringCard,
    alt: 'Resident Engineering',
  },
  {
    pageId: 'qualityControl',
    number: '02',
    image: images.qualityControlCard,
    alt: 'Quality Control',
  },
  {
    pageId: 'productionOutsourcing',
    number: '03',
    image: images.productionOutsourcingCard,
    alt: 'Production Outsourcing',
  },
  {
    pageId: 'sortingInspection',
    number: '04',
    image: images.sortingInspectionCard,
    alt: 'Sorting & Inspection',
  },
  {
    pageId: 'rework',
    number: '05',
    image: images.reworkCard,
    alt: 'Rework',
  },
  {
    pageId: 'productionSupport',
    number: '06',
    image: images.productionSupportCard,
    alt: 'Production Support',
  },
];

export default function ServicesPage() {
  const { t } = useTranslation(['services', 'common', 'home']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title') },
  ];

  const overview = t('services:overviewPage', { returnObjects: true }) as {
    overline: string; headline: string; body: string;
  };

  return (
    <>
      <section className="relative overflow-hidden bg-carbon flex items-end" style={{ minHeight: 'max(50vh, 420px)' }}>
        <div className="absolute inset-0">
          <img
            src={images.servicesOverview}
            alt=""
            width={1600}
            height={1067}
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 hidden md:block" style={{ background: 'linear-gradient(90deg, rgba(11,13,14,0.94) 0%, rgba(11,13,14,0.78) 48%, rgba(11,13,14,0.30) 100%)' }} />
          <div className="absolute inset-0 md:hidden" style={{ background: 'linear-gradient(180deg, rgba(11,13,14,0.70) 0%, rgba(11,13,14,0.88) 100%)' }} />
        </div>

        <div className="relative w-full py-16 md:py-20" style={{ paddingTop: 'max(4rem, calc(var(--header-height) + 1rem))' }}>
          <Container>
            <div className="max-w-2xl">
              <Breadcrumbs items={breadcrumbs} className="mb-6 text-porcelain/70 [&_a]:text-porcelain/70 [&_a:hover]:text-porcelain [&_span]:text-porcelain/70 [&_svg]:text-porcelain/50" />
              <span className="block text-caption uppercase tracking-[0.2em] text-porcelain/80 font-medium mb-4">
                {overview.overline}
              </span>
              <h1 className="font-display text-porcelain font-bold" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.025em', textWrap: 'balance' as const }}>
                {overview.headline}
              </h1>
              <p className="mt-6 text-porcelain/80" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: 1.6, maxWidth: '58ch' }}>
                {overview.body}
              </p>
            </div>
          </Container>
        </div>
      </section>

      <section className="py-section-lg bg-porcelain">
        <Container>
          <h2 className="sr-only">{t('services:title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.pageId}
                pageId={service.pageId}
                number={service.number}
                image={service.image}
                alt={service.alt}
              />
            ))}
          </div>
        </Container>
      </section>

      <ServiceCta
        title={t('home:finalCta.headline')}
        body={t('home:finalCta.body')}
        showServicesLink={false}
      />
    </>
  );
}
