import { forwardRef } from 'react';

import { useFieldContext } from '@/components/forms/FormField';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string | React.ReactNode;
  invalid?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, invalid, className = '', ...props }, ref) => {
    const field = useFieldContext();
    return (
      <label className={`flex items-start gap-3 cursor-pointer ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          aria-invalid={invalid || field?.invalid || undefined}
          aria-describedby={field?.describedBy}
          className={`mt-0.5 w-5 h-5 min-w-[20px] min-h-[20px] accent-steel cursor-pointer ${invalid ? 'border-error' : ''}`}
          {...props}
        />
        <span className={`text-body-sm leading-relaxed ${invalid ? 'text-error' : 'text-ink-600'}`}>
          {label}
        </span>
      </label>
    );
  },
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
