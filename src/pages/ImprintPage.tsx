import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { siteConfig } from '@/config/site';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';

function isPlaceholder(value: string): boolean {
  return !value || value.startsWith('TODO_') || value.includes('TODO') || value === 'HOSTING_PROVIDER';
}

function FieldRow({ label, value, requiresVerification }: { label: string; value: string; requiresVerification?: boolean }) {
  const needsVerification = requiresVerification || isPlaceholder(value);
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-3 border-b border-sand-200 last:border-b-0">
      <dt className="text-body-sm text-ink-500 sm:w-48 flex-shrink-0">{label}</dt>
      <dd className={`text-body ${needsVerification ? 'text-steel' : 'text-ink'}`}>
        {needsVerification ? (
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            <span className="italic">— {value || 'pending'}</span>
          </span>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export default function ImprintPage() {
  const { t } = useTranslation(['legal', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('legal:imprint') },
  ];

  const address = siteConfig.address;

  return (
    <>
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-6" />
          <h1 className="text-2xl sm:text-heading-lg md:text-display font-display font-bold text-ink">
            {t('legal:imprintContent.title')}
          </h1>
          <p className="mt-3 text-body-lg text-ink-500 max-w-2xl">
            {t('legal:imprintContent.intro')}
          </p>
        </Container>
      </Section>

      <Section background="porcelain" spacing="lg">
        <Container maxWidth="container-md">
          <div className="p-4 bg-steel/5 border border-steel/20 rounded-sm flex items-start gap-3 mb-8">
            <AlertTriangle className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-body-sm text-ink-600">{t('legal:imprintContent.disclaimer')}</p>
          </div>

          <dl className="flex flex-col">
            <FieldRow label={t('legal:imprintContent.company')} value={siteConfig.companyLegalName} />
            <FieldRow label={t('legal:imprintContent.address')} value={`${address.street} ${address.streetNumber}, ${address.postalCode} ${address.city}, ${address.country}`.replace(/^,\s*,\s*,\s*$/, '').trim()} />
            <FieldRow label={t('legal:imprintContent.contact')} value={siteConfig.email ? `${siteConfig.email}${siteConfig.phone ? ' · ' + siteConfig.phone : ''}` : ''} />
            <FieldRow label={t('legal:imprintContent.vatId')} value={siteConfig.vatId} />
            <FieldRow label={t('legal:imprintContent.registrationNumber')} value={siteConfig.registrationNumber} />
            <FieldRow label={t('legal:imprintContent.responsible')} value={siteConfig.companyLegalName} />
            <FieldRow label={t('legal:imprintContent.hosting')} value="HOSTING_PROVIDER" requiresVerification />
          </dl>
        </Container>
      </Section>
    </>
  );
}
