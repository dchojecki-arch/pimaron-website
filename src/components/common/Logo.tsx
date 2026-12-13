import BrandLogo from './BrandLogo';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  return <BrandLogo variant={variant} size="md" priority className={className} linkToHome />;
}
