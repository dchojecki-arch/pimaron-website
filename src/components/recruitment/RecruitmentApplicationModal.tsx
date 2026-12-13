import { useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import RecruitmentApplicationForm from '@/components/recruitment/RecruitmentApplicationForm';

interface RecruitmentApplicationModalProps {
  open: boolean;
  onClose: () => void;
  jobId?: string;
  position?: string;
}

export default function RecruitmentApplicationModal({
  open,
  onClose,
  jobId,
  position,
}: RecruitmentApplicationModalProps) {
  const { t } = useTranslation('careers');
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (open) {
      previousFocus.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      previousFocus.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-start justify-center bg-carbon/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t('applicationForm.title')}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="relative w-full max-w-[900px] mx-4 my-6 sm:my-10 bg-porcelain rounded-lg shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-porcelain border-b border-sand-300 rounded-t-lg">
          <h2 className="text-heading-sm font-display font-bold text-ink">
            {t('applicationForm.title')}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-sm text-ink-500 hover:text-ink hover:bg-sand-200 transition-colors duration-fast"
            aria-label={t('closeModal', { defaultValue: 'Close' })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <RecruitmentApplicationForm jobId={jobId} position={position} />
        </div>
      </div>
    </div>
  );
}
