import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { PageId } from '@/types/routes';
import { useReveal } from '@/hooks/useReveal';

interface CrossLinksProps {
  links: { pageId: PageId; label: string }[];
}

export default function CrossLinks({ links }: CrossLinksProps) {
  const { t } = useTranslation('services');
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLDivElement>();

  if (links.length === 0) return null;

  return (
    <section className="py-section-lg bg-carbon">
      <Container>
        <div ref={ref} className={`${isVisible ? 'reveal-visible' : 'reveal-init'}`}>
          <span className="text-caption uppercase tracking-[0.2em] font-medium" style={{ color: 'rgba(247,245,240,0.68)' }}>
            {t('cta.relatedServices')}
          </span>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {links.map((link) => (
              <Link
                key={link.pageId}
                to={getPathForPage(link.pageId, lang)}
                className="group flex items-center justify-between gap-4 rounded-lg p-5 min-h-[64px] transition-all duration-200"
                style={{
                  backgroundColor: '#171A1C',
                  border: '1px solid rgba(247,245,240,0.10)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#22272A';
                  e.currentTarget.style.borderColor = 'rgba(191,216,230,0.45)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#171A1C';
                  e.currentTarget.style.borderColor = 'rgba(247,245,240,0.10)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span className="text-body font-display font-semibold" style={{ color: '#F7F5F0' }}>
                  {link.label}
                </span>
                <ArrowRight
                  className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: 'rgba(247,245,240,0.72)' }}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
