import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ContactForm from '@/components/forms/ContactForm';
import StartProjectForm from '@/components/forms/StartProjectForm';
import ContactDetails from '@/components/contact/ContactDetails';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import type { BreadcrumbItem } from '@/types/routes';

type Tab = 'contact' | 'startProject';

export default function ContactPage() {
  const { t } = useTranslation(['contact', 'common']);
  const lang = useCurrentLanguage();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('form') === 'project' ? 'startProject' : 'contact';
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [heroRef, heroVisible] = useReveal<HTMLDivElement>();
  const [formRef, formVisible] = useReveal<HTMLDivElement>();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('contact:title') },
  ];

  return (
    <>

      {/* Hero */}
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <div ref={heroRef}>
            <Breadcrumbs items={breadcrumbs} className="mb-6" />
            <span
              className={`block text-caption uppercase tracking-[0.15em] text-ink-500 font-medium mb-3 stagger-1 ${heroVisible ? 'reveal-visible' : 'reveal-init'}`}
            >
              {t('contact:hero.eyebrow')}
            </span>
            <h1
              className={`text-2xl sm:text-heading-lg md:text-display font-display font-bold text-ink max-w-2xl stagger-2 ${heroVisible ? 'reveal-visible' : 'reveal-init'}`}
            >
              {t('contact:hero.headline')}
            </h1>
            <p
              className={`mt-4 text-body-lg text-ink-500 max-w-2xl leading-relaxed stagger-3 ${heroVisible ? 'reveal-visible' : 'reveal-init'}`}
            >
              {t('contact:hero.lead')}
            </p>
            <p
              className={`mt-3 text-body text-ink-600 font-medium stagger-4 ${heroVisible ? 'reveal-visible' : 'reveal-init'}`}
            >
              {t('contact:hero.cta')}
            </p>
          </div>
        </Container>
      </Section>

      {/* Two-column layout */}
      <Section background="porcelain" spacing="lg">
        <Container>
          <div className="contact-layout">
            {/* Left column: contact details */}
            <div className="contact-details-column">
              <ContactDetails />
            </div>

            {/* Right column: form */}
            <div ref={formRef}>
              <div
                className={`flex gap-2 mb-8 p-1 bg-sand-200 rounded-sm stagger-1 ${formVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className={`flex-1 min-h-[44px] px-4 py-2.5 text-body-sm font-medium rounded-sm transition-colors duration-200 ${
                    activeTab === 'contact'
                      ? 'bg-porcelain-100 text-ink shadow-sm'
                      : 'text-ink-500 hover:text-ink'
                  }`}
                >
                  {t('contact:form.title')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('startProject')}
                  className={`flex-1 min-h-[44px] px-4 py-2.5 text-body-sm font-medium rounded-sm transition-colors duration-200 ${
                    activeTab === 'startProject'
                      ? 'bg-porcelain-100 text-ink shadow-sm'
                      : 'text-ink-500 hover:text-ink'
                  }`}
                >
                  {t('contact:form.startProject.title')}
                </button>
              </div>

              <div
                className={`bg-porcelain-100 border border-sand-300 rounded-lg p-6 sm:p-8 lg:p-10 stagger-2 ${formVisible ? 'reveal-visible' : 'reveal-init'}`}
              >
                {activeTab === 'contact' ? (
                  <>
                    <h2 className="text-heading-sm font-display font-semibold text-ink mb-2">
                      {t('contact:form.title')}
                    </h2>
                    <p className="text-body-sm text-ink-500 mb-6">
                      {t('contact:form.subtitle')}
                    </p>
                    <ContactForm />
                  </>
                ) : (
                  <>
                    <h2 className="text-heading-sm font-display font-semibold text-ink mb-2">
                      {t('contact:form.startProject.title')}
                    </h2>
                    <p className="text-body-sm text-ink-500 mb-6">
                      {t('contact:form.startProject.subtitle')}
                    </p>
                    <StartProjectForm />
                  </>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
