import type { ReactNode } from 'react';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface ContentBlockProps {
  overline: string;
  headline: string;
  body: string;
  background?: 'cream' | 'cream-200';
  children?: ReactNode;
}

export default function ContentBlock({
  overline,
  headline,
  body,
  background = 'cream',
  children,
}: ContentBlockProps) {
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const bgClass = background === 'cream-200' ? 'bg-sand-200' : 'bg-porcelain';

  return (
    <section className={`py-section-lg ${bgClass}`}>
      <Container>
        <div ref={ref} className={`max-w-3xl ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
            {overline}
          </span>
          <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink" style={{ textWrap: 'balance' }}>
            {headline}
          </h2>
          <p className="mt-6 text-body-lg text-ink-500">
            {body}
          </p>
        </div>
        {children}
      </Container>
    </section>
  );
}
