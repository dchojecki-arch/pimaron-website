import { useTranslation } from 'react-i18next';
import { Briefcase, Check, ArrowRight } from 'lucide-react';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import Button from '@/components/common/Button';
import RecruitmentApplicationForm from '@/components/recruitment/RecruitmentApplicationForm';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { trackEvent } from '@/lib/analytics';
import { useReveal } from '@/hooks/useReveal';
import type { BreadcrumbItem } from '@/types/routes';

export default function CareersPage() {
  const { t } = useTranslation(['careers', 'common']);
  const lang = useCurrentLanguage();
  const [heroRef, heroVisible] = useReveal<HTMLDivElement>();
  const [benefitsRef, benefitsVisible] = useReveal<HTMLDivElement>();
  const [processRef, processVisible] = useReveal<HTMLDivElement>();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('careers:title') },
  ];

  const benefits = Array.from({ length: 4 }, (_, i) => ({
    title: t(`careers:benefits.${i}.title` as never),
    description: t(`careers:benefits.${i}.description` as never),
  }));

  const processSteps = Array.from({ length: 4 }, (_, i) => ({
    number: t(`careers:processSteps.${i}.number` as never),
    title: t(`careers:processSteps.${i}.title` as never),
    description: t(`careers:processSteps.${i}.description` as never),
  }));

  return (
    <>
      {/* Hero */}
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-6" />
          <div ref={heroRef} className={heroVisible ? 'reveal-visible' : 'reveal-init'}>
            <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
              {t('careers:title')}
            </span>
            <h1 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink max-w-2xl">
              {t('careers:heroHeadline')}
            </h1>
            <p className="mt-4 text-body-lg text-ink-500 max-w-2xl">
              {t('careers:heroBody')}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                variant="primary"
                onClick={() => {
                  trackEvent('application_click', { cta_location: 'careers_hero' });
                  document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t('careers:spontaneousCta')}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Benefits */}
      <Section background="porcelain" spacing="lg">
        <Container>
          <div ref={benefitsRef} className={benefitsVisible ? 'reveal-visible' : 'reveal-init'}>
            <h2 className="text-heading-lg md:text-display-sm font-display font-bold text-ink mb-8">
              {t('careers:benefitsTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-sand-300 border border-sand-300 rounded-lg overflow-hidden">
              {benefits.map((benefit, i) => (
                <div
                  key={i}
                  className="bg-porcelain-100 p-6 lg:p-8 flex flex-col gap-3"
                >
                  <Check className="w-6 h-6 text-steel" aria-hidden="true" />
                  <h3 className="text-heading-sm font-display font-semibold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-body-sm text-ink-500 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Positions */}
      <Section background="sand-light" spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-heading-lg md:text-display-sm font-display font-bold text-ink mb-3">
              {t('careers:positionsTitle')}
            </h2>
            <p className="text-body-lg text-ink-500 mb-6">
              {t('careers:positionsSubtitle')}
            </p>
            <div className="p-6 bg-porcelain-100 border border-sand-300 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-body text-ink-500">
                {t('careers:noPositions')}
              </p>
              <Button
                variant="light"
                className="flex-shrink-0"
                onClick={() => {
                  trackEvent('application_click', { cta_location: 'careers_banner' });
                  document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t('careers:spontaneousCta')}
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section background="porcelain" spacing="lg">
        <Container>
          <div ref={processRef} className={processVisible ? 'reveal-visible' : 'reveal-init'}>
            <h2 className="text-heading-lg md:text-display-sm font-display font-bold text-ink mb-8">
              {t('careers:processTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <span className="font-mono text-caption text-steel tracking-[0.15em] font-medium">
                    {step.number}
                  </span>
                  <h3 className="text-heading-sm font-display font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="text-body-sm text-ink-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-body-sm text-ink-500 max-w-2xl bg-sand-200/50 border border-sand-300 rounded-sm p-4">
              {t('careers:processInfo')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Application form (Base44 RecruitFlow ATS embed) */}
      <Section id="application-form" background="sand-light" spacing="lg">
        <Container maxWidth="container-md">
          <div className="max-w-3xl mx-auto">
            <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
              <Briefcase className="inline w-4 h-4 mr-1 text-steel" aria-hidden="true" />
              {t('careers:spontaneousTitle')}
            </span>
            <h2 className="mt-3 text-heading-lg md:text-display-sm font-display font-bold text-ink mb-3">
              {t('careers:applicationForm.title')}
            </h2>
            <p className="text-body-lg text-ink-500 mb-8">
              {t('careers:spontaneousBody')}
            </p>
            <RecruitmentApplicationForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
