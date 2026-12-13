import { useTranslation } from 'react-i18next';
import { ShieldCheck, Download, ArrowRight } from 'lucide-react';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { siteConfig } from '@/config/site';
import { getPathForPage } from '@/config/routes';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { useReveal } from '@/hooks/useReveal';
import { trackEvent } from '@/lib/analytics';

const isFilled = (value: string | undefined) => !!value && value.trim() !== '' && !value.startsWith('TODO_');

export default function QualitySystem() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  const cert = siteConfig.isoCertificate;
  const details = [
    { label: t('quality.certificateNumber'), value: cert.number },
    { label: t('quality.issuer'), value: cert.certificationBody },
    { label: t('quality.validUntil'), value: cert.validUntil },
  ].filter((d) => isFilled(d.value));
  const hasPdf = isFilled(cert.pdfUrl);
  const points = Array.from({ length: 4 }, (_, i) => t(`quality.points.${i}` as never));

  return (
    <section className="py-section-lg bg-sand-200">
      <Container>
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
        >
          <div className="lg:col-span-7">
            <span className="eyebrow text-ink-500">{t('quality.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-ink">
              {t('quality.headline')}{' '}
              <span className="block text-ink-500">{t('quality.headlineLine2')}</span>
            </h2>
            <p className="mt-6 text-body-lg text-ink-500 max-w-[60ch]">{t('quality.body')}</p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-body text-ink-600">
                  <ShieldCheck className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className={`relative w-full max-w-md bg-porcelain-100 border border-line rounded-lg p-8 lg:p-10 shadow-card overflow-hidden ${isVisible ? 'is-drawn' : ''}`}>
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-ice origin-left motion-safe:transition-transform motion-safe:duration-hero ease-premium ${
                  isVisible ? 'scale-x-100' : 'scale-x-0'
                }`}
                style={{ transitionDelay: '200ms' }}
                aria-hidden="true"
              />
              <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" preserveAspectRatio="none">
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="8"
                  pathLength={1}
                  fill="none"
                  stroke="rgb(120 150 175 / 0.55)"
                  strokeWidth="2"
                  className="draw-line"
                  style={{ transitionDuration: '1400ms', transitionDelay: '300ms' }}
                />
              </svg>
              <div className="flex items-center gap-4">
                <span
                  className={`w-12 h-12 rounded-md bg-ink text-porcelain flex items-center justify-center flex-shrink-0 motion-safe:transition-[opacity,transform] motion-safe:duration-reveal ease-premium ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: '350ms' }}
                >
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-heading-lg font-bold text-ink leading-none">ISO 9001</p>
                  <p className="mt-1.5 text-body-sm text-ink-500">{t('trust.isoLabel')}</p>
                </div>
              </div>

              {details.length > 0 && (
                <dl className="mt-8 border-t border-line">
                  {details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-4 py-3 border-b border-line-subtle text-body-sm">
                      <dt className="text-ink-500">{d.label}</dt>
                      <dd className="text-ink font-medium text-right">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {hasPdf ? (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('certificate_download', { interaction_type: 'iso9001_pdf' })}
                  className="group mt-8 inline-flex items-center gap-2 min-h-[44px] text-body-sm font-semibold text-ink transition-colors duration-micro hover:text-steel-600"
                >
                  <Download className="w-4 h-4 motion-safe:transition-transform motion-safe:duration-hover ease-premium group-hover:translate-y-0.5" aria-hidden="true" />
                  {t('quality.downloadCta')}
                </a>
              ) : (
                <div className="mt-8 pt-6 border-t border-line">
                  <p className="text-body-sm text-ink-500">{t('quality.certificateNote')}</p>
                  <Button to={getPathForPage('contact', lang)} variant="outline" className="mt-5">
                    {t('quality.certificateRequest')}
                    <ArrowRight className="ml-2 w-4 h-4 btn-arrow" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
