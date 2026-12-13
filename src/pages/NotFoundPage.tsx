import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';

export default function NotFoundPage() {
  const { t } = useTranslation('common');
  const lang = useCurrentLanguage();

  return (
    <Section background="porcelain" spacing="lg">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="text-display font-bold text-ink-400">404</span>
          <h1 className="text-heading">{t('notFound')}</h1>
          <p className="text-body-lg text-ink-500 max-w-md">{t('notFoundDescription')}</p>
          <Button to={getPathForPage('home', lang)} variant="primary">
            {t('goHome')}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
