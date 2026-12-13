import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Section from '@/components/common/Section';
import Container from '@/components/common/Container';
import { useReveal } from '@/hooks/useReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { DEFECT_KEYS, summarize } from '@/data/demoQuality';

const DEFECT_COLORS = ['bg-steel', 'bg-ice-600', 'bg-ice', 'bg-sand-400'];
const data = summarize('all');
const maxDefect = Math.max(...DEFECT_KEYS.map((k) => data.defects[k]), 1);
const maxShiftNok = Math.max(...data.shifts.map((s) => s.nok), 1);

export default function QualityReporting() {
  const { t, i18n } = useTranslation(['quality', 'home']);
  const [ref, isVisible] = useReveal<HTMLDivElement>();
  const num = new Intl.NumberFormat(i18n.language);
  const pct = new Intl.NumberFormat(i18n.language, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formatInt = (v: number) => num.format(Math.round(v));

  return (
    <Section background="porcelain" spacing="lg">
      <Container maxWidth="container-lg">
        <div ref={ref} className={isVisible ? 'reveal-visible' : 'reveal-init'}>
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
            {t('quality:reporting.eyebrow')}
          </span>
          <h2 className="mt-4 text-heading-lg md:text-display font-display font-bold text-ink max-w-2xl">
            {t('quality:reporting.headline')}
          </h2>
          <p className="mt-6 text-body text-ink-500 leading-relaxed max-w-2xl">{t('quality:reporting.body1')}</p>
          <p className="mt-4 text-body text-ink-500 leading-relaxed max-w-2xl">{t('quality:reporting.body2')}</p>

          <div className="bg-porcelain-100 border border-sand-300 rounded-lg p-6 sm:p-8 mt-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-sand-200 rounded-sm text-caption text-ink-500 mb-6">
              <Info className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              {t('home:reporting.demoNote')}
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <MetricCard label={t('quality:reporting.dashboard.inspected')} value={data.inspected} active={isVisible} format={formatInt} />
              <MetricCard label={t('quality:reporting.dashboard.ok')} value={data.ok} active={isVisible} format={formatInt} valueClass="text-success" />
              <MetricCard label={t('quality:reporting.dashboard.nok')} value={data.nok} active={isVisible} format={formatInt} valueClass="text-error" />
              <MetricCard
                label={t('quality:reporting.dashboard.nokRate')}
                value={data.defectRate}
                active={isVisible}
                format={(v) => pct.format(v)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-body-sm font-semibold text-ink mb-4">{t('quality:reporting.dashboard.defectCategories')}</h3>
                {DEFECT_KEYS.map((key, i) => (
                  <div key={key} className="flex items-center gap-3 mb-2">
                    <span className="w-24 text-caption text-ink-500 text-right">
                      {t(`home:reporting.defectTypes.${key}` as never)}
                    </span>
                    <div className="flex-1 bg-sand-200 rounded-sm h-5 overflow-hidden">
                      <div
                        style={{
                          transform: `scaleX(${isVisible ? data.defects[key] / maxDefect : 0})`,
                          transitionDelay: isVisible ? `${300 + i * 70}ms` : '0ms',
                        }}
                        className={`h-full rounded-sm origin-left transition-transform duration-chart ease-premium ${DEFECT_COLORS[i]}`}
                      />
                    </div>
                    <span className="text-caption font-mono text-ink-500 w-8 tabular-nums">{num.format(data.defects[key])}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <div className="bg-porcelain border border-sand-300 rounded-sm p-4">
                  <h4 className="text-caption text-ink-500 mb-2">{t('quality:reporting.dashboard.currentStatus')}</h4>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ice/20 text-steel text-caption font-medium rounded-sm">
                    <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                    {t('quality:reporting.dashboard.statusActive')}
                  </span>
                </div>

                <div className="bg-porcelain border border-sand-300 rounded-sm p-4">
                  <h4 className="text-caption text-ink-500 mb-2">{t('quality:reporting.dashboard.recentEscalations')}</h4>
                  <p className="text-body-sm text-ink-500">{t('quality:reporting.dashboard.noEscalations')}</p>
                </div>

                <div className="bg-porcelain border border-sand-300 rounded-sm p-4">
                  <h4 className="text-caption text-ink-500 mb-3">
                    {t('quality:reporting.dashboard.byShift')} · NOK
                  </h4>
                  <div className="flex items-end gap-3">
                    {data.shifts.map((s, i) => (
                      <div key={s.id} className="flex flex-col items-center justify-end gap-1 flex-1">
                        <span className="text-[10px] font-mono text-ink-500 tabular-nums">{num.format(s.nok)}</span>
                        <div
                          style={{
                            height: `${Math.round((s.nok / maxShiftNok) * 40)}px`,
                            transform: `scaleY(${isVisible ? 1 : 0})`,
                            transitionDelay: isVisible ? `${600 + i * 70}ms` : '0ms',
                          }}
                          className="w-full bg-steel rounded-sm origin-bottom transition-transform duration-chart ease-premium"
                        />
                        <span className="text-[10px] text-ink-500">
                          {t(`quality:reporting.dashboard.shift${s.id}` as never)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function MetricCard({
  label,
  value,
  active,
  format,
  valueClass = 'text-ink',
}: {
  label: string;
  value: number;
  active: boolean;
  format: (v: number) => string;
  valueClass?: string;
}) {
  const current = useCountUp(value, active, 700);
  return (
    <div className="bg-porcelain border border-sand-300 rounded-sm p-4">
      <span className="text-caption text-ink-500 mb-1 block">{label}</span>
      <span className={`font-mono text-xl font-bold tabular-nums ${valueClass}`} aria-hidden="true">
        {format(current)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </div>
  );
}
