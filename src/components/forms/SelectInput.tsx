import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

import { useFieldContext } from '@/components/forms/FormField';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ className = '', invalid, options, placeholder, ...props }, ref) => {
    const field = useFieldContext();
    const isInvalid = invalid || field?.invalid;
    return (
      <div className="relative">
        <select
          ref={ref}
          id={field?.id}
          aria-invalid={isInvalid || undefined}
          aria-describedby={field?.describedBy}
          aria-required={field?.required || undefined}
          className={`w-full min-h-[44px] pl-4 pr-10 py-2.5 text-base text-ink bg-porcelain-100 border rounded-sm transition-colors duration-fast outline-none focus-visible:ring-2 focus-visible:ring-offset-1 appearance-none cursor-pointer ${
            isInvalid
              ? 'border-error focus:border-error focus-visible:ring-error/40'
              : 'border-sand-300 focus:border-ink focus-visible:ring-steel/40'
          } ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500 pointer-events-none"
          aria-hidden="true"
        />
      </div>
    );
  },
);

SelectInput.displayName = 'SelectInput';

export default SelectInput;
