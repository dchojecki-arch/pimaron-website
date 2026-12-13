import { useRef, useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Upload, X, FileText, CheckCircle2 } from 'lucide-react';

import { recruitmentClient } from '@/lib/base44Client';
import { trackEvent } from '@/lib/analytics';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';

import FormField from '@/components/forms/FormField';
import TextInput from '@/components/forms/TextInput';
import TextArea from '@/components/forms/TextArea';
import SelectInput from '@/components/forms/SelectInput';
import Checkbox from '@/components/forms/Checkbox';
import SubmitButton from '@/components/forms/SubmitButton';
import FormStatus from '@/components/forms/FormStatus';

const ACCEPTED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_CV_SIZE = 10 * 1024 * 1024;

const EXPERIENCE_OPTIONS = ['0-1', '2-3', '4-5', '6-10', '10+'] as const;
const GERMAN_LEVEL_OPTIONS = ['none', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'native'] as const;

interface Position {
  id: string;
  name: string;
}

interface FormValues {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  position_id: string;
  experience_range: string;
  german_level: string;
  message: string;
  consents_accepted: boolean;
  company_website: string;
}

interface RecruitmentApplicationFormProps {
  jobId?: string;
  position?: string;
  className?: string;
}

function getUtmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const val = params.get(key);
    if (val) utm[key] = val;
  }
  return utm;
}

function stripPhoneFormatting(phone: string): string {
  return phone.replace(/[\s+\-()]/g, '');
}

export default function RecruitmentApplicationForm({
  jobId,
  position,
  className = '',
}: RecruitmentApplicationFormProps) {
  const { t } = useTranslation('careers');
  const lang = useCurrentLanguage();
  const location = useLocation();

  const [positions, setPositions] = useState<Position[]>([]);
  const [positionsLoading, setPositionsLoading] = useState(true);

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [applicationNumber, setApplicationNumber] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      position_id: jobId || '',
      experience_range: '',
      german_level: '',
      message: '',
      consents_accepted: false,
      company_website: '',
    },
  });

  useEffect(() => {
    let cancelled = false;
    async function loadPositions() {
      try {
        const result = await recruitmentClient.entities.Position.list();
        if (!cancelled && result) {
          const items = (Array.isArray(result) ? result : result.items ?? []) as { id: string; name?: string; title?: string }[];
          setPositions(items.map((p) => ({ id: p.id, name: p.name || p.title || p.id })));
        }
      } catch {
        // Positions are optional — form works without them
      } finally {
        if (!cancelled) setPositionsLoading(false);
      }
    }
    loadPositions();
    return () => { cancelled = true; };
  }, []);

  const validateCv = useCallback(
    (file: File): boolean => {
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!ACCEPTED_EXTENSIONS.includes(ext) && !ACCEPTED_MIME_TYPES.includes(file.type)) {
        setCvError(t('applicationForm.cvErrorFormat'));
        return false;
      }
      if (file.size > MAX_CV_SIZE) {
        setCvError(t('applicationForm.cvErrorTooLarge'));
        return false;
      }
      setCvError(null);
      return true;
    },
    [t],
  );

  const handleFileSelect = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      if (validateCv(file)) {
        setCvFile(file);
      }
    },
    [validateCv],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFileSelect(e.dataTransfer.files[0]);
    },
    [handleFileSelect],
  );

  const validate = useCallback(
    (data: FormValues): Record<string, string> | null => {
      const errs: Record<string, string> = {};
      if (!data.first_name.trim()) errs.first_name = t('applicationForm.required');
      if (!data.last_name.trim()) errs.last_name = t('applicationForm.required');
      if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        errs.email = t('applicationForm.emailError', { defaultValue: t('applicationForm.required') });
      const digits = stripPhoneFormatting(data.phone);
      if (!digits || digits.length < 7 || digits.length > 15)
        errs.phone = t('applicationForm.phoneError', { defaultValue: t('applicationForm.required') });
      if (!cvFile) errs.cv = t('applicationForm.cvRequired', { defaultValue: t('applicationForm.required') });
      if (!data.consents_accepted) errs.consents_accepted = t('applicationForm.consentRequired', { defaultValue: t('applicationForm.required') });
      return Object.keys(errs).length > 0 ? errs : null;
    },
    [cvFile, t],
  );

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const onSubmit = async (data: FormValues) => {
    if (data.company_website) return;

    const validationErrors = validate(data);
    if (validationErrors) {
      setFieldErrors(validationErrors);
      return;
    }
    setFieldErrors({});

    setSubmitState('submitting');
    setErrorMessage(null);

    try {
      let cvUrl = '';
      if (cvFile) {
        const uploadResult = await recruitmentClient.integrations.Core.UploadFile({ file: cvFile });
        cvUrl = uploadResult?.file_url || uploadResult?.url || '';
        if (!cvUrl) {
          throw new Error('CV upload returned no URL');
        }
      }

      const selectedPosition = positions.find((p) => p.id === data.position_id);
      const utm = getUtmParams();

      const result = await recruitmentClient.functions.invoke('submitApplication', {
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        position_id: data.position_id || undefined,
        position_name: selectedPosition?.name || position || undefined,
        german_level: data.german_level || undefined,
        experience_range: data.experience_range || undefined,
        message: data.message.trim() || undefined,
        source: 'pimaron-website',
        cv_url: cvUrl,
        consents_accepted: true,
        source_page: location.pathname,
        application_language: lang,
        is_embedded: true,
        consent_version: '2024-09-01',
        company_website: data.company_website,
        referrer: document.referrer || undefined,
        landing_path: location.pathname,
        ...utm,
      });

      const appNumber = result?.application_number || result?.applicationNumber || null;
      setApplicationNumber(appNumber);
      setSubmitState('success');
      trackEvent('application_submit', { form_type: 'recruitment' });
    } catch (err) {
      const error = err as { message?: string; response?: { status?: number } };
      if (error.response?.status === 429) {
        setErrorMessage(t('applicationForm.errorDuplicate'));
      } else if (error.message?.includes('upload') || error.message?.includes('CV')) {
        setErrorMessage(t('applicationForm.errorCvUpload'));
      } else {
        setErrorMessage(t('applicationForm.error'));
      }
      setSubmitState('error');
    }
  };

  if (submitState === 'success') {
    return (
      <div className={`bg-porcelain-100 border border-sand-300 rounded-lg p-8 sm:p-10 text-center ${className}`}>
        <CheckCircle2 className="w-12 h-12 text-steel mx-auto mb-4" aria-hidden="true" />
        <h3 className="text-heading-sm font-display font-bold text-ink mb-2">
          {t('applicationForm.successTitle')}
        </h3>
        <p className="text-body text-ink-500 mb-4">
          {t('applicationForm.success')}
        </p>
        {applicationNumber && (
          <p className="text-body-sm font-mono text-steel tracking-wide">
            {t('applicationForm.applicationNumber')}: {applicationNumber}
          </p>
        )}
      </div>
    );
  }

  const experienceOptions = EXPERIENCE_OPTIONS.map((val) => ({
    value: val,
    label: t(`applicationForm.experienceOptions.${val}` as never, { defaultValue: val }),
  }));

  const germanLevelOptions = GERMAN_LEVEL_OPTIONS.map((val) => ({
    value: val,
    label: t(`applicationForm.germanLevelOptions.${val}` as never, { defaultValue: val }),
  }));

  const positionOptions = positions.map((p) => ({ value: p.id, label: p.name }));

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col gap-5 bg-porcelain-100 border border-sand-300 rounded-lg p-6 sm:p-8 lg:p-10 ${className}`}
      noValidate
    >
      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Website (leave empty)</label>
        <input type="text" id="company_website" tabIndex={-1} autoComplete="off" {...register('company_website')} />
      </div>

      {submitState === 'error' && (
        <FormStatus type="error" message={errorMessage || t('applicationForm.error')} />
      )}

      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('applicationForm.firstName')} required error={fieldErrors.first_name || errors.first_name?.message}>
          <TextInput
            {...register('first_name')}
            invalid={!!fieldErrors.first_name}
            placeholder={t('applicationForm.firstNamePlaceholder')}
            aria-required="true"
          />
        </FormField>
        <FormField label={t('applicationForm.lastName')} required error={fieldErrors.last_name || errors.last_name?.message}>
          <TextInput
            {...register('last_name')}
            invalid={!!fieldErrors.last_name}
            placeholder={t('applicationForm.lastNamePlaceholder')}
            aria-required="true"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('applicationForm.email')} required error={fieldErrors.email}>
          <TextInput
            {...register('email')}
            type="email"
            invalid={!!fieldErrors.email}
            placeholder={t('applicationForm.emailPlaceholder')}
            aria-required="true"
          />
        </FormField>
        <FormField label={t('applicationForm.phone')} required error={fieldErrors.phone}>
          <TextInput
            {...register('phone')}
            type="tel"
            invalid={!!fieldErrors.phone}
            placeholder={t('applicationForm.phonePlaceholder')}
            aria-required="true"
          />
        </FormField>
      </div>

      {/* Position */}
      <FormField
        label={t('applicationForm.position')}
        hint={positionsLoading ? t('applicationForm.loadingPositions', { defaultValue: '...' }) : t('applicationForm.optional')}
      >
        <SelectInput
          {...register('position_id')}
          options={positionOptions}
          placeholder={t('applicationForm.positionPlaceholder')}
          defaultValue={jobId || ''}
          disabled={positionsLoading}
        />
      </FormField>

      {/* Experience & German */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label={t('applicationForm.experience')} hint={t('applicationForm.optional')}>
          <SelectInput
            {...register('experience_range')}
            options={experienceOptions}
            placeholder={t('applicationForm.experiencePlaceholder')}
            defaultValue=""
          />
        </FormField>
        <FormField label={t('applicationForm.germanLevel')} hint={t('applicationForm.optional')}>
          <SelectInput
            {...register('german_level')}
            options={germanLevelOptions}
            placeholder={t('applicationForm.germanLevelPlaceholder')}
            defaultValue=""
          />
        </FormField>
      </div>

      {/* CV upload */}
      <FormField label={t('applicationForm.cv')} required error={fieldErrors.cv || cvError || undefined} hint={t('applicationForm.cvHint')}>
        {cvFile ? (
          <div className="flex items-center gap-3 p-4 bg-porcelain border border-sand-300 rounded-sm">
            <FileText className="w-5 h-5 text-steel flex-shrink-0" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-body-sm text-ink truncate">{cvFile.name}</p>
              <p className="text-caption text-ink-500">{(cvFile.size / (1024 * 1024)).toFixed(1)} MB</p>
            </div>
            <button
              type="button"
              onClick={() => { setCvFile(null); setCvError(null); if (cvInputRef.current) cvInputRef.current.value = ''; }}
              className="flex-shrink-0 p-1.5 text-ink-500 hover:text-ink rounded-sm hover:bg-sand-200 transition-colors"
              aria-label={t('applicationForm.cvRemove')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => cvInputRef.current?.click()}
            className={`flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed rounded-sm cursor-pointer transition-colors ${
              dragOver
                ? 'border-steel bg-ice/30'
                : fieldErrors.cv || cvError
                  ? 'border-error bg-porcelain'
                  : 'border-sand-300 bg-porcelain hover:border-ink-500'
            }`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') cvInputRef.current?.click(); }}
          >
            <Upload className="w-6 h-6 text-ink-500" aria-hidden="true" />
            <span className="text-body-sm text-ink-500 text-center">{t('applicationForm.cvDragDrop')}</span>
            <input
              ref={cvInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
              className="hidden"
              aria-label={t('applicationForm.cv')}
            />
          </div>
        )}
      </FormField>

      {/* Message */}
      <FormField label={t('applicationForm.message')} hint={t('applicationForm.optional')}>
        <TextArea
          {...register('message')}
          placeholder={t('applicationForm.messagePlaceholder')}
          rows={4}
        />
      </FormField>

      {/* GDPR consent */}
      <FormField label="" error={fieldErrors.consents_accepted}>
        <Checkbox
          {...register('consents_accepted')}
          label={t('applicationForm.privacyConsent')}
          invalid={!!fieldErrors.consents_accepted}
          aria-required="true"
        />
      </FormField>

      <SubmitButton isSubmitting={submitState === 'submitting'}>
        {submitState === 'submitting' ? t('applicationForm.submitting') : t('applicationForm.submit')}
      </SubmitButton>
    </form>
  );
}
