import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { useReveal } from '@/hooks/useReveal';
import { trackEvent } from '@/lib/analytics';

interface ServiceCtaProps {
  title: string;
  body: string;
  showServicesLink?: boolean;
}

export default function ServiceCta({ title, body, showServicesLink = true }: ServiceCtaProps) {
  const { t } = useTranslation('services');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div
          ref={ref}
          className={`bg-carbon rounded-lg text-center ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
          style={{ padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 8vw, 7.5rem)' }}
        >
          <h2
            className="font-display font-bold text-porcelain max-w-2xl mx-auto"
            style={{
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              lineHeight: 1.15,
              textWrap: 'balance',
            }}
          >
            {title}
          </h2>
          <p
            className="mt-5 text-porcelain/80 max-w-xl mx-auto"
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.6,
            }}
          >
            {body}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              to={`${getPathForPage('contact', lang)}?form=project`}
              variant="light"
              onClick={() => trackEvent('service_cta_click', { cta_location: 'service_cta', interaction_type: 'start_project' })}
            >
              {t('cta.startProject')}
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Button>
            {showServicesLink ? (
              <Button
                to={getPathForPage('services', lang)}
                variant="outline"
                className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70"
              >
                {t('cta.exploreServices')}
              </Button>
            ) : (
              <Button
                to={getPathForPage('contact', lang)}
                variant="outline"
                className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70"
              >
                {t('cta.contactTeam')}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
