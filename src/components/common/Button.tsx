import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type React from 'react';
import { Link } from 'react-router-dom';

import { useMagnetic } from '@/hooks/useMagnetic';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'dark' | 'light' | 'ice';

interface BaseButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  loading?: boolean;
  magnetic?: boolean;
}

type ButtonAsButton = BaseButtonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

interface ButtonAsInternalLink extends BaseButtonProps {
  to: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface ButtonAsExternalLink extends BaseButtonProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

type ButtonProps = ButtonAsButton | ButtonAsInternalLink | ButtonAsExternalLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-carbon text-porcelain hover:bg-carbon-800',
  secondary: 'bg-sand text-ink hover:bg-sand-300',
  outline: 'border border-ink text-ink hover:bg-carbon hover:text-porcelain',
  text: 'text-ink hover:text-steel-600',
  dark: 'bg-carbon text-porcelain hover:bg-carbon-800',
  light: 'bg-porcelain-100 text-ink hover:bg-sand border border-sand-300',
  ice: 'bg-ice text-carbon hover:bg-ice-600 hover:text-porcelain',
};

function spawnRipple(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.2;
  const dot = document.createElement('span');
  dot.className = 'btn-ripple';
  dot.setAttribute('aria-hidden', 'true');
  dot.style.width = dot.style.height = `${size}px`;
  dot.style.left = `${e.clientX - rect.left - size / 2}px`;
  dot.style.top = `${e.clientY - rect.top - size / 2}px`;
  el.appendChild(dot);
  window.setTimeout(() => dot.remove(), 700);
}

export default function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    children,
    className = '',
    fullWidth = false,
    loading = false,
    magnetic = false,
  } = props;
  const magneticHandlers = useMagnetic<HTMLElement>();
  const pointer = { ...(magnetic ? magneticHandlers : {}), onPointerDown: spawnRipple };
  const content = magnetic ? <span className="magnetic-inner inline-flex items-center justify-center">{children}</span> : children;

  const baseClass = `btn-fx group relative inline-flex items-center justify-center font-sans text-body-sm font-medium tracking-wide transition-[background-color,border-color,color,box-shadow,transform] duration-hover ease-premium hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 aria-[busy=true]:cursor-progress px-6 py-3 rounded-sm min-h-[44px] text-center ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={baseClass} onClick={props.onClick} {...pointer}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isExternal = props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={baseClass}
        onClick={props.onClick}
        {...pointer}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  const {
    type = 'button',
    variant: _variant,
    fullWidth: _fullWidth,
    loading: _loading,
    magnetic: _magnetic,
    disabled,
    ...rest
  } = props as ButtonAsButton;
  void _variant;
  void _fullWidth;
  void _loading;
  void _magnetic;
  return (
    <button
      type={type}
      {...rest}
      className={baseClass}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...pointer}
    >
      <span className={`inline-flex items-center justify-center ${magnetic ? 'magnetic-inner' : ''} ${loading ? 'opacity-0' : ''}`}>{children}</span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="w-4 h-4 rounded-full border-2 border-current border-r-transparent animate-spin" />
        </span>
      )}
    </button>
  );
}
