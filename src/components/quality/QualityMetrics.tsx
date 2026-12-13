import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';

interface CounterProps {
  end: number;
  suffix?: string;
  visible: boolean;
}

function AnimatedCounter({ end, suffix = '', visible }: CounterProps) {
  const [value, setValue] = useState(end);
  const hasAnimated = useRef(false);
  const rafRef = useRef<number | null>(null);
  const mountTime = useRef(Date.now());

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!prefersReducedMotion) setValue(0);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setValue(end);
      return;
    }

    if (!visible || hasAnimated.current) return;
    hasAnimated.current = true;

    if (Date.now() - mountTime.current < 200) {
      setValue(end);
      return;
    }

    const duration = 1000;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [visible, end]);

  return (
    <span aria-label={`${end}${suffix}`}>
      <span aria-hidden="true">
        {value}
        {suffix}
      </span>
    </span>
  );
}

function OemReveal({ visible }: { visible: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  }, []);

  const shouldAnimate = !reducedMotion;

  return (
    <span className="metric-value metric-value--wide font-mono font-bold text-porcelain leading-none">
      <span
        className="metric-value-line"
        style={
          shouldAnimate
            ? {
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition:
                  'opacity 600ms cubic-bezier(0.22,1,0.36,1), transform 600ms cubic-bezier(0.22,1,0.36,1)',
              }
            : undefined
        }
      >
        OEM &
      </span>
      <span
        className="metric-value-line"
        style={
          shouldAnimate
            ? {
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition:
                  'opacity 600ms cubic-bezier(0.22,1,0.36,1) 100ms, transform 600ms cubic-bezier(0.22,1,0.36,1) 100ms',
              }
            : undefined
        }
      >
        TIER 1
      </span>
    </span>
  );
}

export default function QualityMetrics() {
  const { t } = useTranslation('quality');
  const [ref, visible] = useReveal<HTMLDivElement>({ threshold: 0.4 });

  return (
    <Section background="carbon" spacing="lg">
      <Container>
        <div ref={ref}>
          <span
            className={`block text-caption uppercase tracking-[0.15em] text-ice font-medium mb-4 stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('metrics.eyebrow')}
          </span>
          <h2
            className={`text-heading-lg font-display font-bold text-porcelain leading-tight max-w-2xl mb-10 stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
          >
            {t('metrics.headline')}
          </h2>

          <div className="border border-carbon-700 rounded-lg overflow-hidden">
            <div className="metrics-grid gap-px bg-carbon-800">
              {/* 20+ */}
              <div
                className={`metric-card bg-carbon p-8 lg:p-10 flex flex-col items-center text-center stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <span
                  className="font-mono font-bold text-porcelain leading-none"
                  style={{ fontSize: 'clamp(1.8rem, 3.3vw, 3.5rem)' }}
                >
                  <AnimatedCounter end={20} suffix="+" visible={visible} />
                </span>
                <span className="text-caption uppercase tracking-[0.15em] text-ice font-medium mt-3">
                  {t('metrics.yearsLabel')}
                </span>
                <span className="text-caption text-porcelain/70 mt-1">
                  {t('metrics.yearsDescription')}
                </span>
              </div>

              {/* 3 */}
              <div
                className={`metric-card bg-carbon p-8 lg:p-10 flex flex-col items-center text-center stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <span
                  className="font-mono font-bold text-porcelain leading-none"
                  style={{ fontSize: 'clamp(1.8rem, 3.3vw, 3.5rem)' }}
                >
                  <AnimatedCounter end={3} visible={visible} />
                </span>
                <span className="text-caption uppercase tracking-[0.15em] text-ice font-medium mt-3">
                  {t('metrics.countriesLabel')}
                </span>
                <span className="text-caption text-porcelain/70 mt-1">
                  {t('metrics.countriesDescription')}
                </span>
              </div>

              {/* OEM & TIER 1 */}
              <div
                className={`metric-card bg-carbon p-8 lg:p-10 flex flex-col items-center text-center stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
              >
                <OemReveal visible={visible} />
                <span className="text-caption uppercase tracking-[0.15em] text-ice font-medium mt-3">
                  {t('metrics.oemLabel')}
                </span>
                <span className="text-caption text-porcelain/70 mt-1">
                  {t('metrics.oemDescription')}
                </span>
              </div>

              {/* ISO 9001 */}
              <div
                className={`metric-card bg-carbon p-8 lg:p-10 flex flex-col items-center text-center stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'} border border-transparent ${visible ? 'iso-border-draw' : ''}`}
              >
                <span
                  className="font-mono font-bold text-porcelain leading-none"
                  style={{
                    fontSize: 'clamp(1.8rem, 3.3vw, 3.5rem)',
                    overflowWrap: 'normal',
                    wordBreak: 'keep-all',
                  }}
                >
                  {'ISO\u00a09001'}
                </span>
                <span className="text-caption uppercase tracking-[0.15em] text-ice font-medium mt-3">
                  {t('metrics.isoLabel')}
                </span>
                <span className="text-caption text-porcelain/70 mt-1">
                  {t('metrics.isoDescription')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
