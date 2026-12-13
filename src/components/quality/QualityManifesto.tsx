import { useTranslation } from 'react-i18next';
import { useReveal } from '@/hooks/useReveal';
import Section from '@/components/common/Section';
import Container from '@/components/common/Container';

export default function QualityManifesto() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>();

  const lines = [
    { key: 'line1', cls: 'text-body-lg sm:text-heading-sm font-display text-porcelain/90 leading-relaxed' },
    { key: 'line2', cls: 'text-body text-porcelain/80 leading-relaxed mt-4' },
    { key: 'line3', cls: 'text-body text-porcelain/80 leading-relaxed mt-4' },
    { key: 'line4', cls: 'text-body text-porcelain/80 leading-relaxed mt-4' },
    { key: 'line5', cls: 'text-body text-porcelain/80 leading-relaxed mt-4' },
    { key: 'line6', cls: 'text-body-lg font-display font-semibold text-ice mt-6' },
  ];

  return (
    <Section background="carbon" spacing="lg">
      <Container maxWidth="container-md">
        <div ref={ref} className="text-center max-w-2xl mx-auto">
          {lines.map((line, i) => (
            <p
              key={line.key}
              className={`${line.cls} ${visible ? `reveal-visible stagger-${i + 1}` : 'reveal-init'}`}
            >
              {t(`manifesto.${line.key}`)}
            </p>
          ))}

          <div className="w-16 h-px bg-porcelain/20 mx-auto my-8" aria-hidden="true" />

          <p
            className={`text-heading-sm sm:text-heading font-display font-bold text-porcelain tracking-wide ${
              visible ? 'mask-reveal-visible stagger-6' : 'mask-reveal-init'
            }`}
          >
            {t('manifesto.closing')}
          </p>
        </div>
      </Container>
    </Section>
  );
}
