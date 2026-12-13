import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Cookie, Check, X, ChevronDown } from 'lucide-react';

import { getConsent, setConsent } from '@/lib/consent';

type BannerState = 'hidden' | 'visible' | 'expanded';

export default function CookieConsent() {
  const { t } = useTranslation(['common', 'legal']);
  const [state, setState] = useState<BannerState>('hidden');
  const [preferences, setPreferences] = useState({
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      const timer = setTimeout(() => setState('visible'), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleReset = () => setState('visible');
    window.addEventListener('pimaron:consent-reset', handleReset);
    return () => window.removeEventListener('pimaron:consent-reset', handleReset);
  }, []);

  const handleAcceptAll = () => {
    setConsent({ analytics: true, marketing: true });
    setState('hidden');
  };

  const handleRejectAll = () => {
    setConsent({ analytics: false, marketing: false });
    setState('hidden');
  };

  const handleSavePreferences = () => {
    setConsent(preferences);
    setState('hidden');
  };

  const handleToggle = (category: 'analytics' | 'marketing') => {
    setPreferences((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  if (state === 'hidden') return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 sm:pb-6"
      role="dialog"
      aria-label={t('legal:cookieBanner.title')}
      aria-live="polite"
    >
      <div className="mx-auto max-w-2xl bg-porcelain-100 text-ink rounded-lg shadow-2xl border border-sand-300 overflow-hidden">
        {state === 'visible' && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <Cookie className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <h2 className="text-heading-sm font-display font-semibold text-ink">
                  {t('legal:cookieBanner.title')}
                </h2>
                <p className="mt-2 text-body-sm text-ink-500 leading-relaxed">
                  {t('legal:cookieBanner.description')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm transition-colors duration-fast hover:bg-carbon-800"
              >
                {t('legal:cookieBanner.acceptAll')}
              </button>
              <button
                type="button"
                onClick={handleRejectAll}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-transparent text-ink font-sans text-body-sm font-medium rounded-sm border border-sand-300 transition-colors duration-fast hover:bg-sand-200"
              >
                {t('legal:cookieBanner.rejectNonEssential')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setState('expanded');
                }}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-transparent text-ink-500 font-sans text-body-sm font-medium rounded-sm transition-colors duration-fast hover:text-ink flex items-center justify-center gap-1"
              >
                {t('legal:cookieBanner.managePreferences')}
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {state === 'expanded' && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <Cookie className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-heading-sm font-display font-semibold text-ink">
                    {t('legal:cookieBanner.preferencesTitle')}
                  </h2>
                  <p className="mt-2 text-body-sm text-ink-500 leading-relaxed">
                    {t('legal:cookieBanner.preferencesDescription')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setState('visible')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-ink-400 hover:text-ink transition-colors flex-shrink-0"
                aria-label="Close preferences"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4 p-4 bg-sand-200/50 rounded-sm">
                <div>
                  <h3 className="text-body font-medium text-ink flex items-center gap-2">
                    {t('legal:cookieBanner.necessary')}
                    <span className="text-caption text-steel uppercase tracking-wide">{t('legal:cookieBanner.alwaysActive')}</span>
                  </h3>
                  <p className="mt-1 text-caption text-ink-500 leading-relaxed">
                    {t('legal:cookieBanner.necessaryDescription')}
                  </p>
                </div>
                <Check className="w-5 h-5 text-success flex-shrink-0 mt-1" aria-hidden="true" />
              </div>

              <div className="flex items-start justify-between gap-4 p-4 bg-sand-200/50 rounded-sm">
                <div className="flex-1">
                  <h3 className="text-body font-medium text-ink">
                    {t('legal:cookieBanner.analytics')}
                  </h3>
                  <p className="mt-1 text-caption text-ink-500 leading-relaxed">
                    {t('legal:cookieBanner.analyticsDescription')}
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={() => handleToggle('analytics')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-sand-300 peer-checked:bg-steel rounded-full transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-porcelain-100 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>

              <div className="flex items-start justify-between gap-4 p-4 bg-sand-200/50 rounded-sm">
                <div className="flex-1">
                  <h3 className="text-body font-medium text-ink">
                    {t('legal:cookieBanner.marketing')}
                  </h3>
                  <p className="mt-1 text-caption text-ink-500 leading-relaxed">
                    {t('legal:cookieBanner.marketingDescription')}
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={() => handleToggle('marketing')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-sand-300 peer-checked:bg-steel rounded-full transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-porcelain-100 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleSavePreferences}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm transition-colors duration-fast hover:bg-carbon-800"
              >
                {t('legal:cookieBanner.savePreferences')}
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 min-h-[44px] px-5 py-2.5 bg-transparent text-ink font-sans text-body-sm font-medium rounded-sm border border-sand-300 transition-colors duration-fast hover:bg-sand-200"
              >
                {t('legal:cookieBanner.acceptAll')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
