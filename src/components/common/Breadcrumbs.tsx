import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import type { BreadcrumbItem } from '@/types/routes';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`flex items-center gap-1 text-body-sm ${className}`}>
        <ol className="flex items-center gap-1 flex-wrap">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-1">
                {item.path ? (
                  <Link
                    to={item.path}
                    className={`text-ink-500 hover:text-ink transition-colors ${isLast ? 'text-ink font-medium' : ''}`}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-ink font-medium' : 'text-ink-500'} aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
                {!isLast && <ChevronRight className="w-3 h-3 text-ink-500" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
