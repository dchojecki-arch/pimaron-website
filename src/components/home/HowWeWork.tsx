import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import ProcessTimeline from '@/components/common/ProcessTimeline';
import { useReveal } from '@/hooks/useReveal';

const STEP_COUNT = 5;

export default function HowWeWork() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const steps = Array.from({ length: STEP_COUNT }, (_, i) => ({
    number: t(`process.steps.${i}.number` as never),
    title: t(`process.steps.${i}.title` as never),
    description: t(`process.steps.${i}.description` as never),
  }));

  return (
    <section className="py-section-lg bg-sand-200">
      <Container>
        <div ref={ref} className={`max-w-2xl mb-12 md:mb-16 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="eyebrow text-ink-500">{t('process.overline')}</span>
          <h2 className="mt-5 text-display font-display font-bold text-ink">{t('process.headline')}</h2>
        </div>

        <ProcessTimeline steps={steps} ringClass="ring-sand-200" />
      </Container>
    </section>
  );
}
