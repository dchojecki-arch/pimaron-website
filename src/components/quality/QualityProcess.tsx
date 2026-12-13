import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import ProcessTimeline, { type ProcessStep } from '@/components/common/ProcessTimeline';
import { useReveal } from '@/hooks/useReveal';

export default function QualityProcess() {
  const { t } = useTranslation('quality');
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const raw = t('process.steps', { returnObjects: true });
  const steps = Array.isArray(raw) ? (raw as ProcessStep[]) : [];

  return (
    <Section background="white" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref} className={isVisible ? 'reveal-visible' : 'reveal-init'}>
          <span className="eyebrow text-ink-500">{t('process.eyebrow')}</span>
          <h2 className="mt-5 text-display font-display font-bold text-ink max-w-2xl">{t('process.headline')}</h2>
        </div>

        <ProcessTimeline steps={steps} ringClass="ring-white" className="mt-12" />
      </Container>
    </Section>
  );
}
