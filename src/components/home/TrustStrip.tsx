import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { useCountUp } from '@/hooks/useCountUp';

const items = [
  { valueKey: 'trust.years', labelKey: 'trust.yearsLabel' },
  { valueKey: 'trust.iso', labelKey: 'trust.isoLabel' },
  { valueKey: 'trust.oem', labelKey: 'trust.oemLabel' },
  { valueKey: 'trust.europe', labelKey: 'trust.europeLabel' },
] as const;

export default function TrustStrip() {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLDListElement>();

  return (
    <section className="bg-ink border-t border-line-dark" aria-label={t('trust.isoLabel')}>
      <Container>
        <dl ref={ref} className="grid grid-cols-2 lg:grid-cols-4 divide-line-dark">
          {items.map((item, index) => (
            <div
              key={item.valueKey}
              className={`relative flex flex-col-reverse gap-1.5 py-6 md:py-8 min-w-0 stagger-${index + 1} ${
                isVisible ? 'reveal-visible' : 'reveal-init'
              } ${index % 2 === 1 ? 'pl-5 md:pl-8 border-l border-line-dark' : 'pr-5 md:pr-8'} ${
                index < 2 ? 'border-b border-line-dark lg:border-b-0' : ''
              } ${index === 2 ? 'lg:pl-8 lg:border-l lg:border-line-dark' : ''} ${index > 0 ? 'lg:pl-8' : ''}`}
            >
              <span
                className={`absolute left-0 top-0 h-px w-10 bg-ice origin-left motion-safe:transition-transform motion-safe:duration-hero ease-premium ${
                  index % 2 === 1 || index === 2 ? 'lg:left-8 left-5 md:left-8' : ''
                } ${isVisible ? 'scale-x-100' : 'scale-x-0'}`}
                style={{ transitionDelay: `${200 + index * 80}ms` }}
                aria-hidden="true"
              />
              <dt className="text-caption-lg text-porcelain/70 leading-snug">{t(item.labelKey)}</dt>
              <dd className="font-display text-heading-sm font-semibold text-porcelain tracking-tight tabular-nums">
                {item.valueKey === 'trust.years' ? (
                  <CountedValue text={t(item.valueKey)} active={isVisible} />
                ) : (
                  t(item.valueKey)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function CountedValue({ text, active }: { text: string; active: boolean }) {
  const match = text.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const value = useCountUp(target, active, 1100);
  if (!match) return <>{text}</>;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {match[1]}
        {Math.round(value)}
        {match[3]}
      </span>
    </>
  );
}
