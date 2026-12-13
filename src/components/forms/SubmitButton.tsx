import { Loader2 } from 'lucide-react';

interface SubmitButtonProps {
  children: React.ReactNode;
  isSubmitting: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

export default function SubmitButton({
  children,
  isSubmitting,
  disabled,
  fullWidth = true,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting || disabled}
      className={`${fullWidth ? 'w-full' : ''} inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-ink text-porcelain font-sans text-body-sm font-medium tracking-wide rounded-sm transition-colors duration-fast hover:bg-carbon-700 disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
