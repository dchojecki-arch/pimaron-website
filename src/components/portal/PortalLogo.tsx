import Logo from '@/components/common/Logo';

interface PortalLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export default function PortalLogo({ variant = 'dark', className = '' }: PortalLogoProps) {
  return <Logo variant={variant} className={className} />;
}
