import { Link } from 'react-router-dom';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';

type LogoVariant = 'dark' | 'light';
type LogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  priority?: boolean;
  className?: string;
  linkToHome?: boolean;
}

const sizeMap: Record<LogoSize, string> = {
  sm: 'w-[112px] sm:w-[124px]',
  md: 'w-[132px] sm:w-[148px]',
  lg: 'w-[168px] sm:w-[184px]',
};

const variantClass: Record<LogoVariant, string> = {
  dark: '',
  light: 'brightness-0 invert',
};

export default function BrandLogo({
  variant = 'dark',
  size = 'md',
  priority = false,
  className = '',
  linkToHome = true,
}: BrandLogoProps) {
  const lang = useCurrentLanguage();

  const img = (
    <img
      src="/brand/pimaron-400.webp"
      srcSet="/brand/pimaron-200.webp 200w, /brand/pimaron-400.webp 400w"
      sizes="184px"
      alt="PIMARON"
      width={400}
      height={116}
      decoding="async"
      className={`${sizeMap[size]} h-auto max-w-full select-none ${variantClass[variant]} ${className}`}
      loading={priority ? 'eager' : 'lazy'}
    />
  );

  if (!linkToHome) return img;

  return (
    <Link
      to={getPathForPage('home', lang)}
      className="inline-flex items-center flex-shrink-0"
      aria-label="PIMARON — Home"
    >
      {img}
    </Link>
  );
}
