import { forwardRef } from 'react';

import { useFieldContext } from '@/components/forms/FormField';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className = '', invalid, ...props }, ref) => {
    const field = useFieldContext();
    const isInvalid = invalid || field?.invalid;
    return (
      <input
        ref={ref}
        id={field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field?.describedBy}
        aria-required={field?.required || undefined}
        className={`w-full min-h-[44px] px-4 py-2.5 text-base text-ink bg-porcelain-100 border rounded-sm transition-colors duration-fast outline-none focus-visible:ring-2 focus-visible:ring-offset-1 placeholder:text-ink-400 ${
          isInvalid
            ? 'border-error focus:border-error focus-visible:ring-error/40'
            : 'border-sand-300 focus:border-ink focus-visible:ring-steel/40'
        } ${className}`}
        {...props}
      />
    );
  },
);

TextInput.displayName = 'TextInput';

export default TextInput;
