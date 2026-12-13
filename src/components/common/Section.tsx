import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  spacing?: 'sm' | 'default' | 'lg';
  background?: 'porcelain' | 'white' | 'carbon' | 'sand' | 'sand-light';
  as?: 'section' | 'div' | 'article';
  id?: string;
}

const spacingMap = {
  sm: 'py-section-sm',
  default: 'py-section',
  lg: 'py-section-lg',
};

const backgroundMap = {
  porcelain: 'bg-porcelain',
  white: 'bg-porcelain-100',
  carbon: 'bg-carbon text-porcelain',
  sand: 'bg-sand',
  'sand-light': 'bg-sand-200',
};

export default function Section({
  children,
  className = '',
  spacing = 'default',
  background = 'porcelain',
  as: Tag = 'section',
  id,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={`${spacingMap[spacing]} ${backgroundMap[background]} ${className}`}
    >
      {children}
    </Tag>
  );
}
