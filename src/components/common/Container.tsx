import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'main' | 'header' | 'footer';
  maxWidth?: 'container' | 'container-sm' | 'container-md' | 'container-lg';
}

const maxWidthClass: Record<NonNullable<ContainerProps['maxWidth']>, string> = {
  container: 'max-w-container',
  'container-sm': 'max-w-container-sm',
  'container-md': 'max-w-container-md',
  'container-lg': 'max-w-container-lg',
};

export default function Container({ children, className = '', as: Tag = 'div', maxWidth }: ContainerProps) {
  const widthClass = maxWidth ? maxWidthClass[maxWidth] : '';
  return <Tag className={`container-base ${widthClass} ${className}`}>{children}</Tag>;
}
