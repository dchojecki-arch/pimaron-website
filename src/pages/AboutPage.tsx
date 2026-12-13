import { useTranslation } from 'react-i18next';
import { ArrowRight, MapPin, Award, Building2, Users, UserPlus, Briefcase } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import { images } from '@/config/images';
import type { BreadcrumbItem } from '@/types/routes';

export default function AboutPage() {
  const { t } = useTranslation(['about', 'common', 'navigation']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('about:title') },
  ];

  const hero = t('about:hero', { returnObjects: true }) as { overline: string; headline: string; lead: string; cta: string };
  const experience = t('about:experience', { returnObjects: true }) as { eyebrow: string; headline: string; body1: string; body2: string };
  const international = t('about:international', { returnObjects: true }) as {
    headline: string; body1: string; body2: string; headOffice: string; projectsLabel: string;
    countries: { poland: string; germany: string; austria: string; belgium: string };
  };
  const metrics = t('about:metrics', { returnObjects: true }) as { headline: string; items: { value: string; label: string }[] };
  const organization = t('about:organization', { returnObjects: true }) as {
    eyebrow: string; headline: string; lead: string;
    levels: { title: string; description: string }[];
    recruitment: { title: string; description: string };
  };
  const iso = t('about:iso', { returnObjects: true }) as { eyebrow: string; headline: string; body: string; pillars: string[]; cta: string };
  const finalCta = t('about:finalCta', { returnObjects: true }) as { headline: string; body: string; primaryCta: string; secondaryCta: string };

  const contactPath = `${getPathForPage('contact', lang)}?form=project`;
  const qualityPath = getPathForPage('quality', lang);
  const servicesPath = getPathForPage('services', lang);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-carbon flex items-end" style={{ minHeight: 'max(50vh, 420px)' }}>
        <div className="absolute inset-0">
          <img src={images.about} alt="" width={1600} height={1067} className="w-full h-full object-cover" style={{ objectPosition: 'center 40%' }} loading="eager" />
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
              <div className="mt-8">
                <Button to={contactPath} variant="light">
                  {hero.cta}
                  <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Container>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ice to-transparent" />
      </section>

      {/* Experience */}
      <ExperienceSection data={experience} />

      {/* International */}
      <InternationalSection data={international} />

      {/* Metrics */}
      <MetricsSection data={metrics} />

      {/* Organization */}
      <OrganizationSection data={organization} />

      {/* ISO */}
      <IsoSection data={iso} qualityPath={qualityPath} />

      {/* Final CTA */}
      <section className="py-section-lg bg-carbon">
        <Container>
          <div className="max-w-3xl">
            <h2 className="section-title font-display font-bold text-porcelain">{finalCta.headline}</h2>
            <p className="mt-6 body-copy text-porcelain/80">{finalCta.body}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button to={contactPath} variant="ice">
                {finalCta.primaryCta}
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to={servicesPath} variant="outline" className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70">
                {finalCta.secondaryCta}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function ExperienceSection({ data }: { data: { eyebrow: string; headline: string; body1: string; body2: string } }) {
  const [ref, vis] = useReveal<HTMLDivElement>();
  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div ref={ref} className={`max-w-3xl ${vis ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">{data.eyebrow}</span>
          <h2 className="mt-4 section-title font-display font-bold text-ink">{data.headline}</h2>
          <p className="mt-6 body-copy text-ink-500">{data.body1}</p>
          <p className="mt-4 body-copy text-ink-500">{data.body2}</p>
        </div>
      </Container>
    </section>
  );
}

function InternationalSection({ data }: { data: { headline: string; body1: string; body2: string; headOffice: string; projectsLabel: string; countries: { poland: string; germany: string; austria: string; belgium: string } } }) {
  const [ref, vis] = useReveal<HTMLDivElement>();
  const locations = [
    { country: data.countries.poland, label: data.headOffice, type: 'hq' as const },
    { country: data.countries.germany, label: data.projectsLabel, type: 'project' as const },
    { country: data.countries.austria, label: data.projectsLabel, type: 'project' as const },
    { country: data.countries.belgium, label: data.projectsLabel, type: 'project' as const },
  ];

  return (
    <section className="py-section-lg bg-porcelain-100">
      <Container>
        <div ref={ref} className={`${vis ? 'reveal-visible' : 'reveal-init'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="section-title font-display font-bold text-ink">{data.headline}</h2>
              <p className="mt-6 body-copy text-ink-500">{data.body1}</p>
              <p className="mt-4 body-copy text-ink-500">{data.body2}</p>
            </div>
            <div className="flex flex-col gap-4">
              {locations.map((loc) => (
                <div key={loc.country} className={`flex items-center gap-4 p-4 rounded-lg border ${loc.type === 'hq' ? 'bg-carbon text-porcelain border-carbon-700' : 'bg-porcelain border-sand-300'}`}>
                  <MapPin className={`w-5 h-5 flex-shrink-0 ${loc.type === 'hq' ? 'text-ice' : 'text-steel'}`} aria-hidden="true" />
                  <div>
                    <p className={`text-body-sm font-semibold ${loc.type === 'hq' ? 'text-porcelain' : 'text-ink'}`}>{loc.country}</p>
                    <p className={`text-caption ${loc.type === 'hq' ? 'text-porcelain/70' : 'text-ink-500'}`}>{loc.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function AnimatedCounter({ target, suffix = '', duration = 1200 }: { target: number; suffix?: string; duration?: number }) {
  const [elRef, visible] = useReveal<HTMLSpanElement>({ threshold: 0.3 });
  const count = useCountUp(target, visible, duration);

  return (
    <span ref={elRef}>
      <span className="sr-only">{`${target}${suffix}`}</span>
      <span aria-hidden="true">
        {Math.round(count)}
        {suffix}
      </span>
    </span>
  );
}

function MetricsSection({ data }: { data: { headline: string; items: { value: string; label: string }[] } }) {
  const [ref, vis] = useReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="py-section-lg bg-carbon">
      <Container>
        <div ref={ref} className={`${vis ? 'reveal-visible' : 'reveal-init'}`}>
          <h2 className="section-title font-display font-bold text-porcelain text-center max-w-3xl mx-auto">{data.headline}</h2>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-carbon-700">
            {data.items.map((item) => {
              const isISO = item.value === 'ISO 9001';
              const numericValue = parseInt(item.value.replace(/\D/g, ''), 10);
              const hasSuffix = item.value.includes('+');
              return (
                <div key={item.label} className="bg-carbon p-6 md:p-8 text-center flex flex-col items-center gap-2">
                  <span className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-porcelain" aria-label={item.value}>
                    {isISO ? (
                      <span className="text-2xl md:text-3xl border border-ice/30 rounded-md px-3 py-1 inline-block">{item.value}</span>
                    ) : (
                      <AnimatedCounter target={numericValue} suffix={hasSuffix ? '+' : ''} />
                    )}
                  </span>
                  <span className="text-caption uppercase tracking-[0.12em] text-porcelain/70 font-medium">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

const orgIcons = [Building2, Users, Briefcase, UserPlus];

function OrganizationSection({ data }: {
  data: { eyebrow: string; headline: string; lead: string; levels: { title: string; description: string }[]; recruitment: { title: string; description: string } };
}) {
  const [ref, vis] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div ref={ref} className={`${vis ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">{data.eyebrow}</span>
          <h2 className="mt-4 section-title font-display font-bold text-ink max-w-3xl">{data.headline}</h2>
          <p className="mt-6 body-copy text-ink-500 max-w-2xl">{data.lead}</p>

          <div className="mt-12 relative">
            {/* Vertical line connector */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-sand-300 hidden lg:block" aria-hidden="true" />

            <div className="flex flex-col gap-6">
              {data.levels.map((level, idx) => {
                const Icon = orgIcons[idx] || Users;
                return (
                  <div key={level.title} className="flex gap-6 items-start relative">
                    <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-carbon text-porcelain flex-shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 bg-porcelain-100 border border-sand-300 rounded-lg p-6">
                      <h3 className="text-heading-sm font-display font-semibold text-ink">{level.title}</h3>
                      <p className="mt-2 body-copy text-ink-500">{level.description}</p>
                    </div>
                  </div>
                );
              })}

              {/* Recruitment */}
              <div className="flex gap-6 items-start relative">
                <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-ice text-carbon flex-shrink-0">
                  <UserPlus className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 bg-porcelain-100 border border-sand-300 rounded-lg p-6">
                  <h3 className="text-heading-sm font-display font-semibold text-ink">{data.recruitment.title}</h3>
                  <p className="mt-2 body-copy text-ink-500">{data.recruitment.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function IsoSection({ data, qualityPath }: { data: { eyebrow: string; headline: string; body: string; pillars: string[]; cta: string }; qualityPath: string }) {
  const [ref, vis] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-sand-200">
      <Container>
        <div ref={ref} className={`${vis ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">{data.eyebrow}</span>
          <h2 className="mt-4 section-title font-display font-bold text-ink max-w-3xl">{data.headline}</h2>
          <p className="mt-6 body-copy text-ink-500 max-w-2xl whitespace-pre-line">{data.body}</p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.pillars.map((pillar) => (
              <div key={pillar} className="flex items-center gap-3 bg-porcelain border border-sand-300 rounded-lg p-5">
                <Award className="w-5 h-5 text-steel flex-shrink-0" aria-hidden="true" />
                <span className="text-body-sm font-medium text-ink">{pillar}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button to={qualityPath} variant="primary">
              {data.cta}
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
