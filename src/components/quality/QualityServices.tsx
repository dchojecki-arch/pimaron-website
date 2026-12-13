import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface ServiceItem {
  title: string;
  description: string;
}

export default function QualityServices() {
  const { t } = useTranslation('quality');
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const items = t('services.items', { returnObjects: true }) as ServiceItem[];

  return (
    <Section background="sand-light" spacing="lg">
      <Container maxWidth="container-lg">
        <div
          ref={ref}
          className={isVisible ? 'reveal-visible' : 'reveal-init'}
        >
          <h2 className="text-heading-lg md:text-display font-display font-bold text-ink text-center">
            {t('services.headline')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-sand-300 border border-sand-300 rounded-lg overflow-hidden mt-10">
            {Array.isArray(items) &&
              items.map((item, i) => (
                <div
                  key={i}
                  className="bg-porcelain p-6 flex flex-col gap-3 before:content-[''] before:block before:w-8 before:h-0.5 before:bg-steel before:mb-2"
                >
                  <h3 className="text-body-sm font-display font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-caption text-ink-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
