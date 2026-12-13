import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';

export default function ThankYouPage() {
  const { t } = useTranslation(['contact', 'common']);
  const lang = useCurrentLanguage();
  const [searchParams] = useSearchParams();
  const isRfq = searchParams.get('form') === 'project';

  const successMessage = isRfq ? t('contact:form.rfqSuccess') : t('contact:form.success');

  return (
    <Section background="porcelain" spacing="lg">
      <Container>
        <SectionHeading
          title={successMessage}
          align="center"
        />
        <div className="mt-8 flex justify-center">
          <Button to={getPathForPage('home', lang)} variant="primary">
            {t('common:goHome')}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
