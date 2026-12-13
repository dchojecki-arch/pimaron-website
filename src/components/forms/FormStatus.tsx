import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { ReactNode } from 'react';

interface FormStatusProps {
  type: 'success' | 'error';
  message: string;
  children?: ReactNode;
}

export default function FormStatus({ type, message, children }: FormStatusProps) {
  const isSuccess = type === 'success';

  return (
    <div
      className={`flex flex-col items-center gap-4 text-center py-12 px-6 rounded-lg ${
        isSuccess ? 'bg-success/5' : 'bg-error/5'
      }`}
      role="status"
      aria-live="polite"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-12 h-12 text-success" aria-hidden="true" />
      ) : (
        <AlertCircle className="w-12 h-12 text-error" aria-hidden="true" />
      )}
      <p className={`text-body-lg max-w-md ${isSuccess ? 'text-ink-600' : 'text-error'}`}>
        {message}
      </p>
      {children}
    </div>
  );
}
