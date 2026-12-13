import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

import { startProjectSchema, type StartProjectFormData } from '@/lib/validations';
import { submitRfq } from '@/lib/contactService';
import { trackEvent, trackLead } from '@/lib/analytics';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';

import FormField from './FormField';
import TextInput from './TextInput';
import TextArea from './TextArea';
import SelectInput from './SelectInput';
import Checkbox from './Checkbox';
import SubmitButton from './SubmitButton';
import FormStatus from './FormStatus';

const countryKeys = ['PL', 'DE', 'AT', 'BE', 'other'] as const;

const serviceKeys = [
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
  'other',
] as const;

const teamSizeKeys = ['1-5', '6-10', '11-20', '20+', 'notSure'] as const;

const TOTAL_STEPS = 5;

export default function StartProjectForm() {
  const { t } = useTranslation(['contact', 'common']);
  const lang = useCurrentLanguage();
  const formStartTime = useRef(Date.now());
  const [currentStep, setCurrentStep] = useState(0);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<StartProjectFormData>({
    resolver: zodResolver(startProjectSchema),
    defaultValues: {
      language: lang,
      sourcePage: 'start-project',
      privacyConsent: false,
    },
  });

  const stepFields: Record<number, (keyof StartProjectFormData)[]> = {
    0: ['service'],
    1: ['projectLocation'],
    2: ['estimatedStartDate'],
    3: ['teamSize'],
    4: ['company', 'firstName', 'lastName', 'email', 'phone', 'country', 'message', 'privacyConsent'],
  };

  const handleNext = async () => {
    const fieldsToValidate = stepFields[currentStep];
    const valid = await trigger(fieldsToValidate as never);
    if (valid) {
      if (currentStep === 0) {
        trackEvent('project_form_start', { form_type: 'project', service_type: getValues('service') });
      }
      setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async (data: StartProjectFormData) => {
    if (submitState === 'submitting') return;
    setSubmitState('submitting');
    const result = await submitRfq(data, formStartTime.current);
    if (result.success) {
      trackEvent('project_form_submit', { form_type: 'project', service_type: data.service, team_size: data.teamSize });
      trackLead(`project-${formStartTime.current}`, { form_type: 'project', service_type: data.service });
      setSubmitState('success');
    } else {
      setSubmitState('error');
    }
  };

  const serviceOptions = serviceKeys.map((key) => ({
    value: key,
    label: t(`contact:form.services.${key}`),
  }));

  const teamSizeOptions = teamSizeKeys.map((key) => ({
    value: key,
    label: t(`contact:form.teamSizes.${key}`),
  }));

  const countryOptions = countryKeys.map((key) => ({
    value: key,
    label: t(`contact:form.countries.${key}`),
  }));

  const privacyLabel = (
    <Trans
      i18nKey="contact:form.privacyConsent"
      components={{
        privacyLink: (
          <Link
            to={getPathForPage('privacy', lang)}
            className="text-ink underline underline-offset-2 hover:text-steel transition-colors"
          />
        ),
      }}
    />
  );

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  if (submitState === 'success') {
    return (
      <FormStatus type="success" message={t('contact:form.rfqSuccess')} />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div aria-live="polite">
        <div className="flex items-center justify-between mb-3">
          <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
            {t('contact:form.startProject.step')} {currentStep + 1} {t('contact:form.startProject.of')} {TOTAL_STEPS}
          </span>
          <span className="text-caption text-ink-500 font-medium">
            {Math.round(progress)}%
          </span>
        </div>
        <div
          className="h-1.5 bg-sand-300 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={currentStep + 1}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-label={`${t('contact:form.startProject.step')} ${currentStep + 1} ${t('contact:form.startProject.of')} ${TOTAL_STEPS}`}
        >
          <div
            className="h-full bg-ice rounded-full transition-all duration-normal ease-out-expo"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        {submitState === 'error' && (
          <FormStatus type="error" message={t('contact:form.error')} />
        )}
        <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave empty)</label>
        <input type="text" id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

        {/* Step 1: Service */}
        {currentStep === 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-heading-sm font-display font-semibold text-ink">
              {t('contact:form.startProject.step1Title')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {serviceOptions.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-3 p-4 border border-sand-300 rounded-sm cursor-pointer transition-colors duration-fast hover:border-ink hover:bg-sand-200 has-[:checked]:border-steel has-[:checked]:bg-ice/10"
                >
                  <input
                    type="radio"
                    value={opt.value}
                    {...register('service')}
                    className="w-5 h-5 accent-steel"
                  />
                  <span className="text-body text-ink">{opt.label}</span>
                </label>
              ))}
            </div>
            {errors.service && (
              <span className="text-caption text-error" role="alert">{errors.service.message}</span>
            )}
          </div>
        )}

        {/* Step 2: Location */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-heading-sm font-display font-semibold text-ink">
              {t('contact:form.startProject.step2Title')}
            </h3>
            <FormField label={t('contact:form.startProject.locationPlaceholder')} required error={errors.projectLocation?.message}>
              <TextInput
                {...register('projectLocation')}
                invalid={!!errors.projectLocation}
                placeholder={t('contact:form.startProject.locationPlaceholder')}
                aria-required="true"
              />
            </FormField>
          </div>
        )}

        {/* Step 3: Start date */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-heading-sm font-display font-semibold text-ink">
              {t('contact:form.startProject.step3Title')}
            </h3>
            <FormField label={t('contact:form.startProject.startDatePlaceholder')} required error={errors.estimatedStartDate?.message}>
              <TextInput
                {...register('estimatedStartDate')}
                invalid={!!errors.estimatedStartDate}
                placeholder={t('contact:form.startProject.startDatePlaceholder')}
                aria-required="true"
              />
            </FormField>
          </div>
        )}

        {/* Step 4: Team size */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-heading-sm font-display font-semibold text-ink">
              {t('contact:form.startProject.step4Title')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {teamSizeOptions.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center justify-center gap-2 p-4 border border-sand-300 rounded-sm cursor-pointer transition-colors duration-fast hover:border-ink hover:bg-sand-200 has-[:checked]:border-steel has-[:checked]:bg-ice/10 text-center"
                >
                  <input
                    type="radio"
                    value={opt.value}
                    {...register('teamSize')}
                    className="w-5 h-5 accent-steel"
                  />
                  <span className="text-body text-ink">{opt.label}</span>
                </label>
              ))}
            </div>
            {errors.teamSize && (
              <span className="text-caption text-error" role="alert">{errors.teamSize.message}</span>
            )}
          </div>
        )}

        {/* Step 5: Contact info */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-5">
            <h3 className="text-heading-sm font-display font-semibold text-ink">
              {t('contact:form.startProject.step5Title')}
            </h3>
            <FormField label={t('contact:form.startProject.company')} required error={errors.company?.message}>
              <TextInput {...register('company')} invalid={!!errors.company} placeholder={t('contact:form.companyPlaceholder')} />
            </FormField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label={t('contact:form.startProject.firstName')} required error={errors.firstName?.message}>
                <TextInput {...register('firstName')} invalid={!!errors.firstName} placeholder={t('contact:form.firstNamePlaceholder')} />
              </FormField>
              <FormField label={t('contact:form.startProject.lastName')} required error={errors.lastName?.message}>
                <TextInput {...register('lastName')} invalid={!!errors.lastName} placeholder={t('contact:form.lastNamePlaceholder')} />
              </FormField>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label={t('contact:form.startProject.email')} required error={errors.email?.message}>
                <TextInput {...register('email')} type="email" invalid={!!errors.email} placeholder={t('contact:form.emailPlaceholder')} />
              </FormField>
              <FormField label={t('contact:form.startProject.phone')}>
                <TextInput {...register('phone')} type="tel" placeholder={t('contact:form.phonePlaceholder')} />
              </FormField>
            </div>
            <FormField label={t('contact:form.startProject.country')} required error={errors.country?.message}>
              <SelectInput
                {...register('country')}
                invalid={!!errors.country}
                options={countryOptions}
                placeholder={t('contact:form.countryPlaceholder')}
                defaultValue=""
              />
            </FormField>
            <FormField label={t('contact:form.startProject.message')} hint={t('contact:form.optional')}>
              <TextArea {...register('message')} placeholder={t('contact:form.startProject.messagePlaceholder')} rows={3} />
            </FormField>
            <FormField label="" error={errors.privacyConsent?.message}>
              <Checkbox
                {...register('privacyConsent')}
                label={privacyLabel}
                invalid={!!errors.privacyConsent}
              />
            </FormField>
            <p className="text-caption text-ink-500 bg-sand-200/50 border border-sand-300 rounded-sm p-3">
              {t('contact:form.startProject.rfqNote')}
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center gap-3 pt-2">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 text-body-sm font-medium text-ink-500 hover:text-ink transition-colors duration-fast"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t('contact:form.startProject.back')}
            </button>
          )}
          {currentStep < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-ink text-porcelain font-sans text-body-sm font-medium tracking-wide rounded-sm transition-colors duration-fast hover:bg-carbon-700"
            >
              {t('contact:form.startProject.next')}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <SubmitButton isSubmitting={submitState === 'submitting'}>
              {submitState === 'submitting' ? t('contact:form.submitting') : t('contact:form.startProject.submit')}
            </SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}
