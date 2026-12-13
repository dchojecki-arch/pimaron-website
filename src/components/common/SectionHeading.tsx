import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  className = '',
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} ${className}`}
    >
      {eyebrow && (
        <span className="text-caption uppercase tracking-[0.15em] text-ink-500 font-medium">
          {eyebrow}
        </span>
      )}
      <Tag className="text-heading max-w-2xl">{title}</Tag>
      {description && (
        <p className="text-body-lg text-ink-500 max-w-2xl">{description}</p>
      )}
      {children}
    </div>
  );
}
