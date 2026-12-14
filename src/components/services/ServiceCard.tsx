import { srcSetFor } from '@/config/images';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { PageId } from '@/types/routes';
import { useReveal } from '@/hooks/useReveal';
import { useSpotlight } from '@/hooks/useSpotlight';

interface ServiceCardProps {
  pageId: PageId;
  number: string;
  image: string;
  alt: string;
}

export default function ServiceCard({ pageId, number, image, alt }: ServiceCardProps) {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();
  const [ref, isVisible] = useReveal<HTMLAnchorElement>();
  const spotlight = useSpotlight<HTMLAnchorElement>();

  const titleKey = `${pageId}.title` as never;
  const descKey = `${pageId}.description` as never;

  return (
    <Link
      to={getPathForPage(pageId, lang)}
      ref={ref}
      {...spotlight}
      className={`spotlight group flex flex-col h-full bg-porcelain-100 border border-sand-300 rounded-lg overflow-hidden transition-[box-shadow,border-color] duration-hover ease-premium hover:shadow-[0_18px_40px_-20px_rgba(60,90,115,0.35)] hover:border-steel/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel ${isVisible ? 'reveal-visible' : 'reveal-init'}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          srcSet={srcSetFor(image)}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          alt={alt}
          width={1200}
          height={750}
          className="w-full h-full object-cover transition-transform duration-slower ease-premium group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent" />
        <span className="absolute top-4 left-4 font-display text-5xl font-bold text-porcelain/90">
          {number}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 lg:p-8">
        <h3 className="text-heading-sm font-display font-semibold text-ink text-balance">
          {t(titleKey)}
        </h3>
        <p className="mt-3 text-body-sm text-ink-500 leading-relaxed flex-1">
          {t(descKey)}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-ink transition-colors duration-micro group-hover:text-steel">
          {t('common:learnMore')}
          <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
