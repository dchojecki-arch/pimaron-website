import type { ReactNode } from 'react';

import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface ServiceSectionGridProps {
  overline: string;
  headline?: string;
  items: { title: string; description: string }[];
  columns?: 2 | 3;
  background?: 'cream' | 'cream-200' | 'sand-light' | 'ink-900' | 'porcelain';
  children?: ReactNode;
}

export default function ServiceSectionGrid({
  overline,
  headline,
  items,
  columns = 2,
  background = 'cream',
  children,
}: ServiceSectionGridProps) {
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const bgClass: Record<string, string> = {
    cream: 'bg-porcelain',
    porcelain: 'bg-porcelain',
    'cream-200': 'bg-sand-200',
    'sand-light': 'bg-sand-200',
    'ink-900': 'bg-carbon text-porcelain',
  };

  const bg = bgClass[background] ?? 'bg-porcelain';
  const isDark = background === 'ink-900';
  const gridCols = columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
  const dividerColor = isDark ? 'bg-carbon-700' : 'bg-sand-300';
  const cardBg = isDark ? 'bg-carbon-800' : 'bg-porcelain-100';
  const titleColor = isDark ? 'text-porcelain' : 'text-ink';
  const descColor = isDark ? 'text-porcelain/80' : 'text-ink-500';
  const overlineColor = isDark ? 'text-porcelain/70' : 'text-ink-500';

  return (
    <section className={`py-section-lg ${bg}`}>
      <Container>
        <div ref={ref} className={`max-w-2xl mb-10 md:mb-12 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className={`text-caption uppercase tracking-[0.2em] ${overlineColor} font-medium`}>
            {overline}
          </span>
          {headline && (
            <h2 className={`mt-4 text-heading-lg md:text-display font-display font-bold ${titleColor}`} style={{ textWrap: 'balance' }}>
              {headline}
            </h2>
          )}
        </div>

        <div className={`grid grid-cols-1 ${gridCols} gap-px ${dividerColor} border ${dividerColor} rounded-lg overflow-hidden`}>
          {items.map((item, i) => (
            <div key={i} className={`${cardBg} p-6 lg:p-8 flex flex-col gap-3 min-w-0`}>
              <h3 className={`text-heading-sm font-display font-semibold ${titleColor} leading-snug`}>
                {item.title}
              </h3>
              <p className={`text-body-sm ${descColor} leading-relaxed`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {children}
      </Container>
    </section>
  );
}
