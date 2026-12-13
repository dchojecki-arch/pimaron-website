import { useTranslation } from 'react-i18next';
import { AlertTriangle } from 'lucide-react';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';

export default function CookiesPage() {
  const { t } = useTranslation(['legal', 'common']);
  const lang = useCurrentLanguage();

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t('common:companyName'), path: getPathForPage('home', lang) },
    { label: t('legal:cookies') },
  ];

  return (
    <>
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-6" />
          <h1 className="text-2xl sm:text-heading-lg md:text-display font-display font-bold text-ink">
            {t('legal:cookies')}
          </h1>
          <p className="mt-3 text-body-lg text-ink-500 max-w-2xl">
            {t('legal:description')}
          </p>
        </Container>
      </Section>

      <Section background="porcelain" spacing="lg">
        <Container maxWidth="container-md">
          <div className="max-w-none">
            <div className="p-4 bg-steel/5 border border-steel/20 rounded-sm flex items-start gap-3 mb-8">
              <AlertTriangle className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-body-sm text-ink-600">{t('legal:cookiesContent.disclaimer')}</p>
            </div>

            <p className="text-body-lg text-ink-600 mb-8">{t('legal:cookiesContent.intro')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:cookiesContent.whatAreCookies')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:cookiesContent.whatAreCookiesBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:cookiesContent.types')}
            </h2>

            <h3 className="text-body-lg font-medium text-ink mt-6 mb-2">
              {t('legal:cookiesContent.necessary')}
            </h3>
            <p className="text-body text-ink-600 mb-4">{t('legal:cookiesContent.necessaryBody')}</p>

            <h3 className="text-body-lg font-medium text-ink mt-6 mb-2">
              {t('legal:cookiesContent.analytics')}
            </h3>
            <p className="text-body text-ink-600 mb-4">{t('legal:cookiesContent.analyticsBody')}</p>

            <h3 className="text-body-lg font-medium text-ink mt-6 mb-2">
              {t('legal:cookiesContent.marketing')}
            </h3>
            <p className="text-body text-ink-600 mb-6">{t('legal:cookiesContent.marketingBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:cookiesContent.managing')}
            </h2>
            <p className="text-body text-ink-600 mb-6">{t('legal:cookiesContent.managingBody')}</p>

            <h2 className="text-heading-sm font-display font-semibold text-ink mt-8 mb-3">
              {t('legal:cookiesContent.thirdParty')}
            </h2>
            <p className="text-body text-ink-600">{t('legal:cookiesContent.thirdPartyBody')}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
