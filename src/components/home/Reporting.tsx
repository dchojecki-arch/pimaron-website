import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { useReveal } from '@/hooks/useReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { prefersReducedMotion } from '@/lib/motion';
import { DEFECT_KEYS, DEMO_SHIFTS, summarize, type DefectKey, type ShiftFilter } from '@/data/demoQuality';

type Tone = 'default' | 'success' | 'error';

const STAGE_DELAYS = [0, 450, 800, 1150, 1500];
const FINAL_STAGE = STAGE_DELAYS.length;

export default function Reporting() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const [dashRef, dashVisible] = useReveal<HTMLDivElement>({ threshold: 0.2 });
  const [shift, setShift] = useState<ShiftFilter>('all');
  const [category, setCategory] = useState<DefectKey | 'all'>('all');
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!dashVisible) return;
    if (prefersReducedMotion()) {
      setStage(FINAL_STAGE);
      return;
    }
    const timers = STAGE_DELAYS.map((delay, i) => window.setTimeout(() => setStage(i + 1), delay));
    return () => timers.forEach(window.clearTimeout);
  }, [dashVisible, run]);

  const data = summarize(shift);
  const int = new Intl.NumberFormat(lang);
  const pct = new Intl.NumberFormat(lang, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const maxDefect = Math.max(...DEFECT_KEYS.map((k) => data.defects[k]), 1);
  const shiftMetric = (s: (typeof DEMO_SHIFTS)[number]) => (category === 'all' ? s.nok : s.defects[category]);
  const maxShift = Math.max(...DEMO_SHIFTS.map(shiftMetric), 1);
  const topDefect = DEFECT_KEYS.reduce((a, b) => (data.defects[b] > data.defects[a] ? b : a));
  const counting = stage >= 1;

  const feed = [
    ...data.shifts.map((s) => ({
      time: s.closedAt,
      text: t('reporting.feed.shiftClosed', { n: s.id, inspected: int.format(s.inspected), nok: s.nok }),
      tone: 'default' as Tone,
    })),
    {
      time: '06:10',
      text: t('reporting.feed.topDefect', {
        category: t(`reporting.defectTypes.${topDefect}` as never),
        count: data.defects[topDefect],
      }),
      tone: 'error' as Tone,
    },
    { time: '06:15', text: t('reporting.feed.report'), tone: 'success' as Tone },
  ];

  const shiftOptions: ShiftFilter[] = ['all', 1, 2, 3];
  const chip = (active: boolean) =>
    `h-8 px-3 rounded-sm text-caption-lg font-medium transition-[background-color,color,border-color] duration-micro ease-premium border ${
      active ? 'bg-ink text-porcelain border-ink' : 'bg-porcelain text-ink-600 border-line hover:border-line-strong hover:text-ink'
    }`;

  return (
    <section className="py-section-lg bg-porcelain">
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-6">
            <span className="eyebrow text-ink-500">{t('reporting.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-ink">
              {t('reporting.headline')} <span className="text-ink-500">{t('reporting.headlineLine2')}</span>
            </h2>
          </div>
          <p className="lg:col-span-6 text-body-lg text-ink-500 max-w-[60ch]">{t('reporting.body')}</p>
        </div>

        <div
          ref={dashRef}
          className={`mt-12 md:mt-16 bg-porcelain-100 border border-line rounded-lg overflow-hidden shadow-card ${dashVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 bg-sand-100 border-b border-line">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-sand-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-sand-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-sand-400" />
              </span>
              <span className="text-body-sm font-semibold text-ink truncate">{t('reporting.dashboardTitle')}</span>
              <span className="inline-flex items-center h-6 px-2.5 rounded-sm border border-line bg-porcelain font-mono text-caption text-ink-500 uppercase tracking-wide">
                {t('reporting.dashboardBadge')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setStage(0);
                setRun((r) => r + 1);
              }}
              className="group inline-flex items-center gap-2 h-8 px-3 rounded-sm border border-line bg-porcelain text-caption-lg font-medium text-ink-600 hover:text-ink hover:border-line-strong transition-colors duration-micro"
            >
              <RotateCcw className="w-3.5 h-3.5 motion-safe:transition-transform motion-safe:duration-hover ease-premium group-hover:-rotate-45" aria-hidden="true" />
              {t('reporting.replay')}
            </button>
          </div>

          <div className="flex flex-col gap-3 px-5 sm:px-6 lg:px-8 pt-5 sm:pt-6">
            <div role="group" aria-label={t('reporting.filters.shiftLabel')} className="flex flex-wrap gap-2">
              {shiftOptions.map((opt) => (
                <button key={opt} type="button" aria-pressed={shift === opt} onClick={() => setShift(opt)} className={chip(shift === opt)}>
                  {opt === 'all' ? t('reporting.filters.all') : t('reporting.filters.shift', { n: opt })}
                </button>
              ))}
            </div>
            <div role="group" aria-label={t('reporting.filters.categoryLabel')} className="flex flex-wrap gap-2">
              {(['all', ...DEFECT_KEYS] as const).map((opt) => (
                <button key={opt} type="button" aria-pressed={category === opt} onClick={() => setCategory(opt)} className={chip(category === opt)}>
                  {opt === 'all' ? t('reporting.filters.allCategories') : t(`reporting.defectTypes.${opt}` as never)}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-8" key={run}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-live="polite">
              <StatCard label={t('reporting.categories.totalInspected')} value={data.inspected} active={counting} format={(v) => int.format(Math.round(v))} />
              <StatCard label={t('reporting.categories.ok')} value={data.ok} active={counting} tone="success" format={(v) => int.format(Math.round(v))} />
              <StatCard label={t('reporting.categories.nok')} value={data.nok} active={counting} tone="error" format={(v) => int.format(Math.round(v))} />
              <StatCard label={t('reporting.defectRate')} value={data.defectRate} active={counting} format={(v) => pct.format(v)} />
            </div>

            <div className="mt-5">
              <div className="flex justify-between font-mono text-caption text-ink-500 tabular-nums">
                <span>OK {pct.format(data.ok / data.inspected)}</span>
                <span>NOK {pct.format(data.defectRate)}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-sand-200 overflow-hidden flex" aria-hidden="true">
                <div
                  className="h-full w-full bg-success/80 origin-left motion-safe:transition-transform motion-safe:duration-chart ease-premium"
                  style={{ transform: `scaleX(${stage >= 2 ? data.ok / data.inspected : 0})` }}
                />
              </div>
            </div>

            <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <Panel title={t('reporting.categories.defectCategories')} aside={`NOK · ${int.format(data.nok)}`}>
                <ul className="flex flex-col gap-3">
                  {DEFECT_KEYS.map((key) => {
                    const count = data.defects[key];
                    const dim = category !== 'all' && category !== key;
                    const tooltipId = `defect-tip-${key}`;
                    return (
                      <li key={key} className="relative group">
                        <button
                          type="button"
                          onClick={() => setCategory(category === key ? 'all' : key)}
                          aria-pressed={category === key}
                          aria-describedby={tooltipId}
                          className={`w-full text-left rounded-sm -mx-1 px-1 py-1 transition-opacity duration-micro ${dim ? 'opacity-40' : 'opacity-100'}`}
                        >
                          <span className="flex justify-between text-body-sm">
                            <span className="text-ink-600">{t(`reporting.defectTypes.${key}` as never)}</span>
                            <span className="font-mono text-ink tabular-nums">{int.format(count)}</span>
                          </span>
                          <span className="mt-2 block h-1.5 bg-sand-200 rounded-full overflow-hidden">
                            <span
                              className="block h-full w-full bg-error/80 rounded-full origin-left motion-safe:transition-transform motion-safe:duration-chart ease-premium"
                              style={{ transform: `scaleX(${stage >= 3 ? count / maxDefect : 0})` }}
                            />
                          </span>
                        </button>
                        <span
                          id={tooltipId}
                          role="tooltip"
                          className="pointer-events-none absolute right-0 -top-8 z-10 whitespace-nowrap rounded-sm bg-ink px-2 py-1 font-mono text-caption text-porcelain opacity-0 translate-y-1 transition-[opacity,transform] duration-micro ease-premium group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
                        >
                          {t('reporting.tooltip', { count, share: pct.format(data.nok ? count / data.nok : 0) })}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Panel>

              <Panel
                title={t('reporting.shiftResults')}
                aside={category === 'all' ? 'NOK' : t(`reporting.defectTypes.${category}` as never)}
              >
                <ul className="flex flex-col gap-3">
                  {DEMO_SHIFTS.map((s) => {
                    const value = shiftMetric(s);
                    const selected = shift === 'all' || shift === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => setShift(shift === s.id ? 'all' : s.id)}
                          aria-pressed={shift === s.id}
                          className={`w-full text-left rounded-sm -mx-1 px-1 py-1 transition-opacity duration-micro ${selected ? 'opacity-100' : 'opacity-40'}`}
                        >
                          <span className="flex justify-between text-body-sm">
                            <span className="text-ink-600">{t('reporting.filters.shift', { n: s.id })}</span>
                            <span className="font-mono text-ink tabular-nums">
                              {value}
                              <span className="ml-2 text-ink-500">/ {int.format(s.inspected)}</span>
                            </span>
                          </span>
                          <span className="mt-2 block h-1.5 bg-sand-200 rounded-full overflow-hidden">
                            <span
                              className="block h-full w-full bg-steel rounded-full origin-left motion-safe:transition-transform motion-safe:duration-chart ease-premium"
                              style={{ transform: `scaleX(${stage >= 3 ? value / maxShift : 0})` }}
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Panel>

              <Panel title={t('reporting.categories.recentActivity')}>
                <ol className="relative flex flex-col gap-4">
                  <span className="absolute left-[3px] top-2 bottom-2 w-px bg-line" aria-hidden="true" />
                  {feed.map((item, i) => (
                    <li
                      key={`${shift}-${item.time}`}
                      className={`relative flex items-start gap-3 pl-5 motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                        stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}
                      style={{ transitionDelay: stage >= 4 ? `${i * 70}ms` : '0ms' }}
                    >
                      <span
                        className={`absolute left-0 top-1.5 w-[7px] h-[7px] rounded-full ${
                          item.tone === 'success' ? 'bg-success' : item.tone === 'error' ? 'bg-error' : 'bg-sand-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-caption text-ink-500 flex-shrink-0 mt-0.5 tabular-nums">{item.time}</span>
                      <span className="text-body-sm text-ink-600">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </Panel>
            </div>

            <div
              className={`mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-md border border-success/30 bg-success-100/60 px-5 py-4 motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                <span className="text-caption uppercase tracking-[0.08em] font-medium text-ink-500">{t('reporting.escalation.title')}</span>
                <span className="text-body-sm font-semibold text-ink">{t('reporting.escalation.status')}</span>
              </span>
              <span className="text-body-sm text-ink-600">{t('reporting.escalation.detail')}</span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-caption-lg text-ink-500">{t('reporting.demoNote')}</p>
      </Container>
    </section>
  );
}

function Panel({ title, aside, children }: { title: string; aside?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-line-subtle bg-porcelain p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <h3 className="text-body font-display font-semibold text-ink">{title}</h3>
        {aside && <span className="font-mono text-caption text-ink-500">{aside}</span>}
      </div>
      {children}
    </div>
  );
}

function StatCard({
  label,
  value,
  active,
  format,
  tone = 'default',
}: {
  label: string;
  value: number;
  active: boolean;
  format: (v: number) => string;
  tone?: Tone;
}) {
  const shown = useCountUp(value, active, 600);
  const styles: Record<Tone, { value: string; dot: string }> = {
    default: { value: 'text-ink', dot: 'bg-steel' },
    success: { value: 'text-success', dot: 'bg-success' },
    error: { value: 'text-error', dot: 'bg-error' },
  };

  return (
    <div className="rounded-md border border-line-subtle bg-porcelain p-4 sm:p-5 flex flex-col gap-3">
      <span className="flex items-center gap-2 text-caption text-ink-500 uppercase tracking-[0.08em] font-medium leading-tight">
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${styles[tone].dot}`} aria-hidden="true" />
        {label}
      </span>
      <span className={`font-display text-heading-lg font-bold tabular-nums leading-none ${styles[tone].value}`}>
        <span className="sr-only">{format(value)}</span>
        <span aria-hidden="true">{format(shown)}</span>
      </span>
    </div>
  );
}
