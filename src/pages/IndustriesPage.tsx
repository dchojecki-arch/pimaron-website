import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle2, Factory, Cpu, Wrench, Package } from 'lucide-react';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';
import type { BreadcrumbItem } from '@/types/routes';

const sectorKeys = ['automotive', 'machinery', 'electronics', 'consumer'] as const;

const sectorIcons = {
  automotive: Factory,
  machinery: Wrench,
  electronics: Cpu,
  consumer: Package,
};

export default function IndustriesPage() {
  const { t } = useTranslation(['industries', 'common', 'navigation']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('industries:title') },
  ];

  const hero = t('industries:hero', { returnObjects: true }) as {
    overline: string; headline: string; lead: string; primaryCta: string; secondaryCta: string;
  };

  const operatingModel = t('industries:operatingModel', { returnObjects: true }) as {
    headline: string; body: string; steps: string[];
    notYourIndustry: string; notYourIndustryBody: string; notYourIndustryCta: string;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-carbon flex items-end" style={{ minHeight: 'max(50vh, 420px)' }}>
        <div className="absolute inset-0">
          <img src={images.industries} alt="" width={1600} height={1067} className="w-full h-full object-cover" style={{ objectPosition: 'center 40%' }} loading="eager" />
          <div className="absolute inset-0 hidden md:block" style={{ background: 'linear-gradient(90deg, rgba(11,13,14,0.94) 0%, rgba(11,13,14,0.78) 48%, rgba(11,13,14,0.30) 100%)' }} />
          <div className="absolute inset-0 md:hidden" style={{ background: 'linear-gradient(180deg, rgba(11,13,14,0.70) 0%, rgba(11,13,14,0.88) 100%)' }} />
        </div>
        <div className="relative w-full py-16 md:py-20" style={{ paddingTop: 'max(4rem, calc(var(--header-height) + 1rem))' }}>
          <Container>
            <div className="max-w-2xl">
              <Breadcrumbs items={breadcrumbs} className="mb-6 text-porcelain/70 [&_a]:text-porcelain/70 [&_a:hover]:text-porcelain [&_span]:text-porcelain/70 [&_svg]:text-porcelain/50" />
              <span className="block text-caption uppercase tracking-[0.2em] text-porcelain/80 font-medium mb-4">{hero.overline}</span>
              <h1 className="section-title font-display text-porcelain font-bold">{hero.headline}</h1>
              <p className="mt-6 body-copy text-porcelain/80">{hero.lead}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button to={`${getPathForPage('contact', lang)}?form=project`} variant="light">
                  {hero.primaryCta}
                  <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to={getPathForPage('services', lang)} variant="outline" className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70">
                  {hero.secondaryCta}
                </Button>
              </div>
            </div>
          </Container>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ice to-transparent" />
      </section>

      {/* Sector sections */}
      {sectorKeys.map((key, idx) => {
        const sector = t(`industries:sectors.${key}`, { returnObjects: true }) as {
          title: string; subtitle: string; body1: string; body2: string; scope: string[]; cta: string;
        };
        const Icon = sectorIcons[key];
        const isEven = idx % 2 === 0;
        return <SectorSection key={key} sector={sector} icon={Icon} isEven={isEven} contactPath={`${getPathForPage('contact', lang)}?form=project`} />;
      })}

      {/* Operating model */}
      <OperatingModelSection model={operatingModel} contactPath={`${getPathForPage('contact', lang)}?form=project`} />
    </>
  );
}

function SectorSection({ sector, icon: Icon, isEven, contactPath }: {
  sector: { title: string; subtitle: string; body1: string; body2: string; scope: string[]; cta: string };
  icon: typeof Factory;
  isEven: boolean;
  contactPath: string;
}) {
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const bg = isEven ? 'bg-porcelain' : 'bg-porcelain-100';

  return (
    <section className={`py-section-lg ${bg}`}>
      <Container>
        <div ref={ref} className={`${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-carbon">
              <Icon className="w-5 h-5 text-porcelain" aria-hidden="true" />
            </span>
            <h2 className="section-title font-display font-bold text-ink">{sector.title}</h2>
          </div>
          <p className="text-body-lg text-ink-500 font-medium max-w-2xl">{sector.subtitle}</p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex flex-col gap-4">
              <p className="body-copy text-ink-500">{sector.body1}</p>
              <p className="body-copy text-ink-500">{sector.body2}</p>
              <div className="mt-4">
                <Button to={contactPath} variant="primary">
                  {sector.cta}
                  <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div>
              <ul className="flex flex-col gap-3">
                {sector.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body-sm text-ink-500">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-steel flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function OperatingModelSection({ model, contactPath }: {
  model: { headline: string; body: string; steps: string[]; notYourIndustry: string; notYourIndustryBody: string; notYourIndustryCta: string };
  contactPath: string;
}) {
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  return (
    <>
      <section className="py-section-lg bg-carbon text-porcelain">
        <Container>
          <div ref={ref} className={`${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
            <h2 className="section-title font-display font-bold text-porcelain max-w-3xl">{model.headline}</h2>
            <p className="mt-6 body-copy text-porcelain/80 max-w-2xl whitespace-pre-line">{model.body}</p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {model.steps.map((step, idx) => (
                <div key={step} className="flex items-center gap-3 bg-carbon-800 border border-carbon-600 rounded-lg px-5 py-4 min-h-[64px] min-w-0">
                  <span className="text-caption text-porcelain/70 font-display font-bold flex-shrink-0">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-body-sm text-porcelain font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section bg-sand-200">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-heading font-display font-bold text-ink">{model.notYourIndustry}</h3>
            <p className="mt-4 body-copy text-ink-500">{model.notYourIndustryBody}</p>
            <div className="mt-8">
              <Button to={contactPath} variant="primary">
                {model.notYourIndustryCta}
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
