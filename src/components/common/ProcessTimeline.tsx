import { useState } from 'react';

import { useReveal } from '@/hooks/useReveal';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: ProcessStep[];
  ringClass: string;
  className?: string;
}

const GAP_PX = 24;
const colClass: Record<number, string> = {
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
};

export default function ProcessTimeline({ steps, ringClass, className = '' }: ProcessTimelineProps) {
  const [wrapRef, visible] = useReveal<HTMLDivElement>({ threshold: 0.25 });
  const [listRef, progress] = useScrollProgress<HTMLOListElement>();
  const [selected, setSelected] = useState<number | null>(null);
  const n = steps.length;
  const last = Math.max(n - 1, 1);

  const desktopFill = selected === null ? (visible ? 1 : 0) : selected / last;
  const trackRight = `calc((100% - ${(n - 1) * GAP_PX}px) / ${n} - 24px)`;

  return (
    <div ref={wrapRef} className={className}>
      <ol ref={listRef} className={`relative grid grid-cols-1 ${colClass[n] ?? 'lg:grid-cols-5'} lg:gap-6`}>
        <span className="hidden lg:block absolute top-6 left-6 h-px bg-line-strong" style={{ right: trackRight }} aria-hidden="true" />
        <span
          className="hidden lg:block absolute top-6 left-6 h-0.5 -mt-px bg-steel origin-left motion-safe:transition-transform motion-safe:duration-[1100ms] ease-premium"
          style={{ right: trackRight, transform: `scaleX(${desktopFill})` }}
          aria-hidden="true"
        />
        <span className="lg:hidden absolute left-6 top-6 bottom-6 w-px bg-line-strong" aria-hidden="true" />
        <span
          className="lg:hidden absolute left-6 top-6 bottom-6 w-0.5 -ml-px bg-steel origin-top"
          style={{ transform: `scaleY(${progress})` }}
          aria-hidden="true"
        />

        {steps.map((step, i) => {
          const checkpoint = i / last;
          const mobileActive = progress >= checkpoint - 0.001;
          const desktopActive = selected === null ? visible : i <= selected;
          const dimmed = selected !== null && selected !== i;

          return (
            <li key={step.number} className="relative flex lg:flex-col gap-5 lg:gap-6 pb-10 last:pb-0 lg:pb-0">
              <button
                type="button"
                onClick={() => setSelected(selected === i ? null : i)}
                aria-pressed={selected === i}
                className={`group relative z-10 flex-shrink-0 w-12 h-12 rounded-full ring-[6px] ${ringClass} border font-mono text-body-sm font-medium flex items-center justify-center motion-safe:transition-[background-color,color,border-color,transform] motion-safe:duration-reveal ease-premium hover:scale-105 ${
                  mobileActive ? 'bg-ink text-porcelain border-ink' : 'bg-porcelain text-ink-500 border-line-strong'
                } ${desktopActive ? 'lg:bg-ink lg:text-porcelain lg:border-ink' : 'lg:bg-porcelain lg:text-ink-500 lg:border-line-strong'}`}
                style={{ transitionDelay: selected === null && visible ? `${i * 120}ms` : '0ms' }}
              >
                <span className="sr-only">{step.title}: </span>
                {step.number}
              </button>
              <div
                className={`pt-2.5 lg:pt-0 lg:pr-2 motion-safe:transition-opacity motion-safe:duration-hover ease-premium ${
                  dimmed ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <h3 className="text-heading-sm font-display font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-body-sm text-ink-500 max-w-[48ch]">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
