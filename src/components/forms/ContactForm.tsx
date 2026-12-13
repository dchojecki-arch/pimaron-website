import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { contactSchema, type ContactFormData } from '@/lib/validations';
import { submitContact } from '@/lib/contactService';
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

const serviceKeys = [
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
  'other',
] as const;

const countryKeys = ['PL', 'DE', 'AT', 'BE', 'other'] as const;

export default function ContactForm() {
  const { t } = useTranslation(['contact', 'common']);
  const lang = useCurrentLanguage();
  const formStartTime = useRef(Date.now());
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      language: lang,
      sourcePage: 'contact',
      privacyConsent: false,
    },
  });

  const serviceOptions = serviceKeys.map((key) => ({
    value: key,
    label: t(`contact:form.services.${key}`),
  }));

  const countryOptions = countryKeys.map((key) => ({
    value: key,
    label: t(`contact:form.countries.${key}`),
  }));

  const onSubmit = async (data: ContactFormData) => {
    if (submitState === 'submitting') return;
    setSubmitState('submitting');
    const result = await submitContact(data, formStartTime.current);
    if (result.success) {
      trackEvent('contact_form_submit', { form_type: 'contact', service_type: data.service });
      trackLead(`contact-${formStartTime.current}`, { form_type: 'contact', service_type: data.service });
      reset();
      setSubmitState('success');
    } else {
      setSubmitState('error');
    }
  };

  if (submitState === 'success') {
    return (
      <FormStatus type="success" message={t('contact:form.success')} />
    );
  }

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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave empty)</label>
        <input type="text" id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {submitState === 'error' && (
        <FormStatus type="error" message={t('contact:form.error')} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('contact:form.company')} required error={errors.company?.message}>
          <TextInput
            {...register('company')}
            invalid={!!errors.company}
            placeholder={t('contact:form.companyPlaceholder')}
            aria-required="true"
          />
        </FormField>

        <FormField label={t('contact:form.service')} required error={errors.service?.message}>
          <SelectInput
            {...register('service')}
            invalid={!!errors.service}
            options={serviceOptions}
            placeholder={t('contact:form.servicePlaceholder')}
            defaultValue=""
            aria-required="true"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('contact:form.firstName')} required error={errors.firstName?.message}>
          <TextInput
            {...register('firstName')}
            invalid={!!errors.firstName}
            placeholder={t('contact:form.firstNamePlaceholder')}
            aria-required="true"
          />
        </FormField>

        <FormField label={t('contact:form.lastName')} required error={errors.lastName?.message}>
          <TextInput
            {...register('lastName')}
            invalid={!!errors.lastName}
            placeholder={t('contact:form.lastNamePlaceholder')}
            aria-required="true"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('contact:form.email')} required error={errors.email?.message}>
          <TextInput
            {...register('email')}
            type="email"
            invalid={!!errors.email}
            placeholder={t('contact:form.emailPlaceholder')}
            aria-required="true"
          />
        </FormField>

        <FormField label={t('contact:form.phone')} hint={t('contact:form.optional')}>
          <TextInput
            {...register('phone')}
            type="tel"
            placeholder={t('contact:form.phonePlaceholder')}
          />
        </FormField>
      </div>

      <FormField label={t('contact:form.country')} required error={errors.country?.message}>
        <SelectInput
          {...register('country')}
          invalid={!!errors.country}
          options={countryOptions}
          placeholder={t('contact:form.countryPlaceholder')}
          defaultValue=""
          aria-required="true"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('contact:form.projectLocation')} hint={t('contact:form.optional')}>
          <TextInput
            {...register('projectLocation')}
            placeholder={t('contact:form.projectLocationPlaceholder')}
          />
        </FormField>

        <FormField label={t('contact:form.estimatedStartDate')} hint={t('contact:form.optional')}>
          <TextInput
            {...register('estimatedStartDate')}
            placeholder={t('contact:form.estimatedStartDatePlaceholder')}
          />
        </FormField>
      </div>

      <FormField label={t('contact:form.message')} required error={errors.message?.message}>
        <TextArea
          {...register('message')}
          invalid={!!errors.message}
          placeholder={t('contact:form.messagePlaceholder')}
          rows={5}
          aria-required="true"
        />
      </FormField>

      <FormField label="" error={errors.privacyConsent?.message}>
        <Checkbox
          {...register('privacyConsent')}
          label={privacyLabel}
          invalid={!!errors.privacyConsent}
          aria-required="true"
        />
      </FormField>

      <SubmitButton isSubmitting={submitState === 'submitting'}>
        {submitState === 'submitting' ? t('contact:form.submitting') : t('contact:form.submit')}
      </SubmitButton>
    </form>
  );
}
