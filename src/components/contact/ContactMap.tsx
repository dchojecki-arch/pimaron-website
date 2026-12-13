import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, ExternalLink } from 'lucide-react';

import { getConsent } from '@/lib/consent';

const EMBED_SRC =
  import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2380.5!2d14.5528!3d53.4285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDI1JzQyLjYiTiAxNMKwMzMnMTAuMSJF!5e0!3m2!1spl!2spl!4v1';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Aleja+Wojska+Polskiego+7%2F5+70-470+Szczecin+Poland';

export default function ContactMap() {
  const { t } = useTranslation('contact');
  const [mapAllowed, setMapAllowed] = useState(false);
  const [userOverride, setUserOverride] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      const consent = getConsent();
      if (consent && consent.marketing) {
        setMapAllowed(true);
      }
    };

    checkConsent();

    const handler = () => checkConsent();
    window.addEventListener('pimaron:consent-change', handler);
    return () => window.removeEventListener('pimaron:consent-change', handler);
  }, []);

  const showMap = mapAllowed || userOverride;

  if (!showMap) {
    return (
      <div
        className="bg-porcelain-100 border border-sand-300 rounded-lg overflow-hidden flex flex-col items-center justify-center text-center p-8"
        style={{ height: 'clamp(280px, 34vw, 380px)' }}
      >
        <MapPin className="w-10 h-10 text-ink-500 mb-4" aria-hidden="true" />
        <p className="text-body-sm text-ink-500 max-w-xs mb-5">
          {t('details.map.blocked')}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            type="button"
            onClick={() => setUserOverride(true)}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-ink text-porcelain text-body-sm font-medium rounded-sm transition-colors hover:bg-carbon-700"
          >
            {t('details.map.showMap')}
          </button>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-sand-300 text-ink text-body-sm font-medium rounded-sm transition-colors hover:border-ink hover:bg-sand-200"
          >
            <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
            {t('details.map.openExternal')}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-lg overflow-hidden border border-sand-300"
      style={{ height: 'clamp(280px, 34vw, 380px)' }}
    >
      <iframe
        src={EMBED_SRC}
        title={t('details.map.title')}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
