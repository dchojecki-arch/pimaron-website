import { useTranslation } from 'react-i18next';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

import { useReveal } from '@/hooks/useReveal';
import ContactMap from '@/components/contact/ContactMap';
import { company } from '@/config/company';
import { trackEvent } from '@/lib/analytics';

const OFFICE_EMAIL = company.email;
const PERSON_EMAIL = 'r.lewens@pimaron.com';
const PERSON_PHONE: string = '';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Aleja+Wojska+Polskiego+7%2F5+70-470+Szczecin+Poland';

export default function ContactDetails() {
  const { t } = useTranslation('contact');
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      {/* Heading */}
      <h2
        className={`text-heading-sm font-display font-semibold text-ink mb-2 stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}
      >
        {t('details.heading')}
      </h2>
      <p
        className={`text-body-sm text-ink-500 leading-relaxed mb-8 stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}
      >
        {t('details.description')}
      </p>

      {/* Office card */}
      <div
        className={`bg-porcelain-100 border border-sand-300 rounded-lg p-6 mb-4 stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}
      >
        <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
          {t('details.office.label')}
        </span>
        <h3 className="text-body font-display font-semibold text-ink mt-2">
          {t('details.office.name')}
        </h3>

        <div className="mt-4 space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-ink-500 flex-shrink-0 mt-0.5 transition-colors group-hover:text-ice" aria-hidden="true" />
            <address className="text-body-sm text-ink-600 not-italic leading-relaxed">
              Aleja Wojska Polskiego 7/5<br />
              70-470 Szczecin<br />
              Polska
            </address>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-ink-500 flex-shrink-0 transition-colors" aria-hidden="true" />
            <a
              href={`mailto:${OFFICE_EMAIL}`}
              onClick={() => trackEvent('email_click', { cta_location: 'contact_office' })}
              className="text-body-sm text-ink-600 hover:text-steel transition-colors underline underline-offset-2"
            >
              {OFFICE_EMAIL}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <a
            href={`mailto:${OFFICE_EMAIL}`}
            onClick={() => trackEvent('email_click', { cta_location: 'contact_office_button' })}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-ink text-porcelain text-body-sm font-medium rounded-sm transition-colors hover:bg-carbon-700"
          >
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            {t('details.office.emailBtn')}
          </a>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-sand-300 text-ink text-body-sm font-medium rounded-sm transition-colors hover:border-ink hover:bg-sand-200"
          >
            <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
            {t('details.office.directionsBtn')}
          </a>
        </div>
      </div>

      {/* Person card */}
      <div
        className={`bg-porcelain-100 border border-sand-300 rounded-lg p-6 mb-4 stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}
      >
        <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
          {t('details.person.label')}
        </span>
        <h3 className="text-body font-display font-semibold text-ink mt-2">
          {t('details.person.name')}
        </h3>
        <span className="text-body-sm text-ink-500">{t('details.person.role')}</span>

        <p className="text-body-sm text-ink-500 leading-relaxed mt-3">
          {t('details.person.description')}
        </p>

        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-ink-500 flex-shrink-0" aria-hidden="true" />
            <a
              href={`mailto:${PERSON_EMAIL}`}
              onClick={() => trackEvent('email_click', { cta_location: 'contact_person' })}
              className="text-body-sm text-ink-600 hover:text-steel transition-colors underline underline-offset-2"
            >
              {PERSON_EMAIL}
            </a>
          </div>

          {PERSON_PHONE && (
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-ink-500 flex-shrink-0" aria-hidden="true" />
              <a
                href={`tel:${PERSON_PHONE.replace(/\s/g, '')}`}
                onClick={() => trackEvent('phone_click', { cta_location: 'contact_person' })}
                className="text-body-sm text-ink-600 hover:text-steel transition-colors underline underline-offset-2"
              >
                {PERSON_PHONE}
              </a>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <a
            href={`mailto:${PERSON_EMAIL}`}
            onClick={() => trackEvent('email_click', { cta_location: 'contact_person_button' })}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-ink text-porcelain text-body-sm font-medium rounded-sm transition-colors hover:bg-carbon-700"
          >
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            {t('details.person.emailBtn')}
          </a>
          {PERSON_PHONE && (
            <a
              href={`tel:${PERSON_PHONE.replace(/\s/g, '')}`}
              onClick={() => trackEvent('phone_click', { cta_location: 'contact_person_button' })}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-sand-300 text-ink text-body-sm font-medium rounded-sm transition-colors hover:border-ink hover:bg-sand-200"
            >
              <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
              {t('details.person.callBtn')}
            </a>
          )}
        </div>
      </div>

      {/* Map */}
      <div className={`stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
        <ContactMap />
      </div>
    </div>
  );
}
