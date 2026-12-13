import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  autoComplete?: string;
  id: string;
}

export default function PasswordField({
  label,
  placeholder,
  value,
  onChange,
  required,
  autoComplete = 'current-password',
  id,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-body-sm font-medium text-ink">
        {label}{required && <span className="text-steel" aria-hidden="true"> *</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className="w-full min-h-[44px] px-4 pr-12 text-body text-ink bg-porcelain-100 border border-sand-300 rounded-sm focus:border-steel focus:outline-none focus:ring-1 focus:ring-steel transition-colors"
        />
        <button
          type="button"
          onClick={() => setIsVisible((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-ink-400 hover:text-ink transition-colors"
          aria-label={isVisible ? 'Ukryj hasło' : 'Pokaż hasło'}
          tabIndex={-1}
        >
          {isVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
