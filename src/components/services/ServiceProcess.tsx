import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface ServiceProcessProps {
  overline: string;
  headline: string;
  steps: { number: string; title: string; description: string }[];
  background?: 'cream' | 'cream-200';
}

export default function ServiceProcess({
  overline,
  headline,
  steps,
  background = 'cream-200',
}: ServiceProcessProps) {
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const bgClass = background === 'cream-200' ? 'bg-sand-200' : 'bg-porcelain';

  return (
    <section className={`py-section-lg ${bgClass}`}>
      <Container>
        <div ref={ref} className={`max-w-2xl mb-12 md:mb-16 ${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.2em] text-ink-500 font-medium">
            {overline}
          </span>
          <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink">
            {headline}
          </h2>
        </div>

        <ol
          className="relative flex flex-col lg:grid lg:gap-6"
          style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        >
          <span aria-hidden="true" className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-sand-300" />
          {steps.map((step, i) => (
            <li key={step.number} className="relative flex gap-4 sm:gap-6 pb-8 last:pb-0 lg:flex-col lg:gap-4 lg:pb-0">
              <div className="flex flex-col items-center flex-shrink-0 lg:items-start">
                <span className="relative flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-ink text-porcelain font-display font-bold text-body-sm z-10 lg:border-4 lg:border-sand-200">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="lg:hidden w-px flex-1 bg-sand-300 mt-2" />
                )}
              </div>
              <div className="flex flex-col gap-2 pt-2 lg:pt-0 flex-1">
                <h3 className="text-heading-sm font-display font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-body-sm text-ink-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
