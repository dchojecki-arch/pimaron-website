import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';

export default function PrivacyPage() {
  const { t } = useTranslation(['legal', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('legal:privacy') },
  ];

  return (
    <>
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-6" />
          <h1 className="text-2xl sm:text-heading-lg md:text-display font-display font-bold text-ink">
            {t('legal:title')}
          </h1>
          <p className="mt-3 text-body-lg text-ink-500 max-w-2xl">
            {t('legal:description')}
          </p>
        </Container>
      </Section>

      <Section background="porcelain" spacing="lg">
        <Container maxWidth="container-md">
          <div className="prose prose-ink max-w-none">
            <div className="p-4 bg-steel/5 border border-steel/20 rounded-sm flex items-start gap-3 mb-8">
              <AlertTriangle className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-body-sm text-ink-600">{t('legal:privacyContent.disclaimer')}</p>
            </div>

            <p className="text-body-lg text-ink-600 mb-8">{t('legal:privacyContent.intro')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.controller')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.controllerBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.dataCollected')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.dataCollectedBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.legalBasis')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.legalBasisBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.storage')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.storageBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.rights')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.rightsBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.cookies')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.cookiesBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.analytics')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:privacyContent.analyticsBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:privacyContent.contact')}
            </h2>
            <p className="text-body text-ink-600">{t('legal:privacyContent.contactBody')}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
