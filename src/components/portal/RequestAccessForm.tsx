import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { trackEvent } from '@/lib/analytics';

const requestAccessSchema = z.object({
  fullName: z.string().min(2, 'Name is required').max(100),
  company: z.string().min(2, 'Company is required').max(200),
  email: z.string().email('Please enter a valid email').max(254),
  phone: z.string().max(50).optional(),
  projectNumber: z.string().max(200).optional(),
  message: z.string().max(5000).optional(),
  privacyConsent: z.boolean().refine((v) => v === true, 'You must accept the privacy policy'),
  website: z.string().max(0).optional(),
});

type RequestAccessData = z.infer<typeof requestAccessSchema>;

export default function RequestAccessForm() {
  const { t } = useTranslation('portal');
  const lang = useCurrentLanguage();
  const formStartTime = useRef(Date.now());
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const submitTimer = useRef<number>();

  useEffect(() => () => window.clearTimeout(submitTimer.current), []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestAccessData>({
    resolver: zodResolver(requestAccessSchema),
    defaultValues: { privacyConsent: false },
  });

  const onSubmit = async (data: RequestAccessData) => {
    if (Date.now() - formStartTime.current < 2000) {
      setSubmitState('error');
      return;
    }
    if (data.website) {
      setSubmitState('success');
      return;
    }

    setSubmitState('submitting');
    trackEvent('portal_access_request', { interaction_type: data.projectNumber ? 'with_project_number' : 'without_project_number' });

    submitTimer.current = window.setTimeout(() => {
      setSubmitState('success');
    }, 500);
  };

  if (submitState === 'success') {
    return (
      <div className="flex flex-col gap-4 p-6 bg-sand-200/50 border border-sand-300 rounded-sm">
        <p className="text-body text-ink leading-relaxed">
          {t('portal:requestAccess.success')}
        </p>
        <Link
          to={getPathForPage('portalLogin', lang)}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors"
        >
          {t('portal:requestAccess.backToLogin')}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave empty)</label>
        <input type="text" id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {submitState === 'error' && (
        <div className="p-3 bg-error/5 border border-error/20 rounded-sm text-caption text-error" role="alert">
          {t('portal:requestAccess.error')}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-fullName" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.fullName')}<span className="text-steel" aria-hidden="true"> *</span>
        </label>
        <input
          id="ra-fullName"
          type="text"
          {...register('fullName')}
          placeholder={t('portal:requestAccess.fullNamePlaceholder')}
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
        {errors.fullName && <span className="text-caption text-error">{errors.fullName.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-company" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.company')}<span className="text-steel" aria-hidden="true"> *</span>
        </label>
        <input
          id="ra-company"
          type="text"
          {...register('company')}
          placeholder={t('portal:requestAccess.companyPlaceholder')}
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
        {errors.company && <span className="text-caption text-error">{errors.company.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-email" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.email')}<span className="text-steel" aria-hidden="true"> *</span>
        </label>
        <input
          id="ra-email"
          type="email"
          {...register('email')}
          placeholder={t('portal:requestAccess.emailPlaceholder')}
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
        {errors.email && <span className="text-caption text-error">{errors.email.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-phone" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.phone')}
        </label>
        <input
          id="ra-phone"
          type="tel"
          {...register('phone')}
          placeholder={t('portal:requestAccess.phonePlaceholder')}
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-projectNumber" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.projectNumber')}
        </label>
        <input
          id="ra-projectNumber"
          type="text"
          {...register('projectNumber')}
          placeholder={t('portal:requestAccess.projectNumberPlaceholder')}
          className="w-full min-h-[44px] px-4 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="ra-message" className="text-body-sm font-medium text-ink">
          {t('portal:requestAccess.message')}
        </label>
        <textarea
          id="ra-message"
          {...register('message')}
          placeholder={t('portal:requestAccess.messagePlaceholder')}
          rows={4}
          className="w-full min-h-[88px] px-4 py-3 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors resize-none"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          {...register('privacyConsent')}
          className="w-4 h-4 mt-1 accent-steel"
        />
        <span className="text-body-sm text-ink-500 leading-relaxed">
          {t('portal:requestAccess.privacyConsent')}
        </span>
      </label>
      {errors.privacyConsent && <span className="text-caption text-error -mt-3">{errors.privacyConsent.message}</span>}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="min-h-[44px] px-6 py-3 bg-carbon text-porcelain font-sans text-body-sm font-medium rounded-sm hover:bg-carbon-800 transition-colors disabled:opacity-50"
      >
        {submitState === 'submitting' ? t('portal:requestAccess.submitting') : t('portal:requestAccess.submit')}
      </button>

      <Link
        to={getPathForPage('portalLogin', lang)}
        className="text-center text-body-sm text-ink-500 hover:text-ink transition-colors link-underline"
      >
        {t('portal:requestAccess.backToLogin')}
      </Link>
    </form>
  );
}
