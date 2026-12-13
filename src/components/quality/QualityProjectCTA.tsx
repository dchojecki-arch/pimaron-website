import { useTranslation } from 'react-i18next';
import { useReveal } from '@/hooks/useReveal';
import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { getPathForPage } from '@/config/routes';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';

export default function QualityProjectCTA() {
  const { t } = useTranslation('quality');
  const lang = useCurrentLanguage();
  const [ref, visible] = useReveal<HTMLDivElement>();

  const contactPath = getPathForPage('contact', lang);

  return (
    <Section background="sand-light" spacing="lg">
      <Container maxWidth="container-md">
        <div ref={ref} className={`text-center ${visible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
            {t('projectCta.eyebrow')}
          </span>
          <h2 className="text-heading-lg md:text-display-sm font-display font-bold text-ink mt-4 mb-4">
            {t('projectCta.headline')}
          </h2>
          <p className="text-body-lg text-ink-500 max-w-xl mx-auto mb-8">
            {t('projectCta.body')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="primary" to={`${contactPath}?form=project&subject=quality`}>
              {t('projectCta.ctaPrimary')}
            </Button>
            <Button variant="outline" to={contactPath}>
              {t('projectCta.ctaSecondary')}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
