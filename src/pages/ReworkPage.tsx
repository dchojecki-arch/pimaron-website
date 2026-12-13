import { useTranslation } from 'react-i18next';
import { images } from '@/config/images';
import { Wrench } from 'lucide-react';

import ServiceHero from '@/components/services/ServiceHero';
import ServiceProcess from '@/components/services/ServiceProcess';
import CrossLinks from '@/components/services/CrossLinks';
import ServiceCta from '@/components/services/ServiceCta';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';


export default function ReworkPage() {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('services:title'), path: getPathForPage('services', lang) },
    { label: t('services:rework.title') },
  ];

  const hero = t('services:rework.hero', { returnObjects: true }) as {
    overline: string; headline: string; body: string; primaryCta: string; secondaryCta: string;
  };
  const activities = t('services:rework.activities', { returnObjects: true }) as {
    overline: string; headline: string; body: string; items: string[];
  };
  const workflow = t('services:rework.workflow', { returnObjects: true }) as {
    overline: string; headline: string;
    steps: { number: string; title: string; description: string }[];
  };
  const crossLinks = t('services:rework.crossLinks', { returnObjects: true }) as {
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
        image={images.rework}
        breadcrumbs={breadcrumbs}
      />

      <section className="py-section-lg bg-sand-200">
        <Container>
          <div ref={ref} className={`max-w-2xl mb-10 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
            <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
              {activities.overline}
            </span>
            <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink">
              {activities.headline}
            </h2>
            <p className="mt-6 text-body-lg text-ink-500">
              {activities.body}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-porcelain-100 border border-sand-300 rounded-lg p-5"
              >
                <Wrench className="w-5 h-5 text-steel flex-shrink-0" aria-hidden="true" />
                <span className="text-body font-medium text-ink-600">{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ServiceProcess
        overline={workflow.overline}
        headline={workflow.headline}
        steps={workflow.steps}
        background="porcelain"
      />

      <ServiceCta
        title={t('services:rework.hero.headline')}
        body={t('services:rework.hero.body')}
      />

      <CrossLinks links={crossLinks} />
    </>
  );
}
