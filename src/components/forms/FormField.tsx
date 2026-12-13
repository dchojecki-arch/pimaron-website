import { createContext, useContext, useId, type ReactNode } from 'react';

interface FieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldContext() {
  return useContext(FieldContext);
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
  hint?: string;
}

export default function FormField({
  label,
  required = false,
  error,
  children,
  className = '',
  hint,
}: FormFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const showHint = Boolean(hint && !error);
  const describedBy = [showHint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error), required }}>
      <div className={`flex flex-col gap-1.5 ${className}`}>
        {label && (
          <label htmlFor={id} className="text-body-sm font-medium text-ink flex items-center gap-1">
            {label}
            {required && <span className="text-steel" aria-hidden="true">*</span>}
          </label>
        )}
        {children}
        {showHint && <span id={hintId} className="text-caption text-ink-500">{hint}</span>}
        {error && (
          <span id={errorId} className="text-caption text-error" role="alert">
            {error}
          </span>
        )}
      </div>
    </FieldContext.Provider>
  );
}
