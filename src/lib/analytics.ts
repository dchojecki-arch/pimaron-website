import { gaMeasurementId } from '@/config/env';
import { getLanguageFromPath } from '@/config/routes';
import { hasAnalyticsConsent } from '@/lib/consent';

export type AnalyticsEvent =
  | 'project_cta_click'
  | 'service_view'
  | 'service_cta_click'
  | 'project_form_start'
  | 'project_form_submit'
  | 'contact_form_submit'
  | 'generate_lead'
  | 'email_click'
  | 'phone_click'
  | 'certificate_download'
  | 'language_switch'
  | 'dashboard_interaction'
  | 'career_view'
  | 'application_click'
  | 'application_submit'
  | 'portal_click'
  | 'portal_access_request';

export interface EventContext {
  service_type?: string;
  cta_location?: string;
  interaction_type?: string;
  form_type?: 'contact' | 'project' | 'recruitment';
  [key: string]: string | number | boolean | undefined;
}

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { gtag?: Gtag; dataLayer?: unknown[] } & Record<string, unknown>;

const sentLeads = new Set<string>();
let loaded = false;

function win(): AnalyticsWindow {
  return window as unknown as AnalyticsWindow;
}

function gtag(): Gtag | null {
  return win().gtag ?? null;
}

function pageContext() {
  const path = window.location.pathname;
  return { page_path: path, page_language: getLanguageFromPath(path) };
}

export function trackEvent(event: AnalyticsEvent, context: EventContext = {}): void {
  if (!gaMeasurementId || !hasAnalyticsConsent()) return;
  gtag()?.('event', event, { ...pageContext(), ...context });
}

export function trackPageView(): void {
  if (!gaMeasurementId || !hasAnalyticsConsent()) return;
  gtag()?.('event', 'page_view', { ...pageContext(), page_location: window.location.origin + window.location.pathname });
}

// Fires once per confirmed submission, even if the success handler re-runs.
export function trackLead(submissionId: string, context: EventContext): void {
  if (sentLeads.has(submissionId)) return;
  sentLeads.add(submissionId);
  trackEvent('generate_lead', context);
}

function loadGoogleAnalytics(sendInitialPageView: boolean): void {
  const w = win();
  w[`ga-disable-${gaMeasurementId}`] = false;
  if (loaded) return;
  loaded = true;

  w.dataLayer = w.dataLayer || [];
  // gtag.js only processes the native `arguments` object, not a rest-parameter array.
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', gaMeasurementId, { send_page_view: false, anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
  document.head.appendChild(script);
  if (sendInitialPageView) trackPageView();
}

export function initAnalytics(): void {
  if (!gaMeasurementId) return;
  if (hasAnalyticsConsent()) loadGoogleAnalytics(false);

  window.addEventListener('pimaron:consent-change', () => {
    if (hasAnalyticsConsent()) {
      loadGoogleAnalytics(true);
    } else {
      win()[`ga-disable-${gaMeasurementId}`] = true;
    }
  });
}
