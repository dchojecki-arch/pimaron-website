import { srcSetFor } from '@/config/images';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { BreadcrumbItem } from '@/types/routes';
import Breadcrumbs from '@/components/common/Breadcrumbs';

interface ServiceHeroProps {
  overline: string;
  headline: string;
  body: string;
  primaryCtaKey: string;
  secondaryCtaKey: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function ServiceHero({
  overline,
  headline,
  body,
  primaryCtaKey,
  secondaryCtaKey,
  image,
  breadcrumbs,
}: ServiceHeroProps) {
  const { t } = useTranslation(['services', 'common']);
  const lang = useCurrentLanguage();

  return (
    <section className="relative overflow-hidden bg-carbon flex items-end" style={{ minHeight: 'max(50vh, 420px)' }}>
      <div className="absolute inset-0">
        <img
          src={image}
          srcSet={srcSetFor(image)}
          sizes="100vw"
          alt=""
          width={1600}
          height={1067}
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 40%' }}
          loading="eager"
          fetchPriority="high"
        />
        {/* Desktop: strong left, fading right to reveal image */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: 'linear-gradient(90deg, rgba(11,13,14,0.94) 0%, rgba(11,13,14,0.78) 48%, rgba(11,13,14,0.30) 100%)',
          }}
        />
        {/* Mobile: full coverage for readability */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(11,13,14,0.70) 0%, rgba(11,13,14,0.88) 100%)',
          }}
        />
      </div>

      <div className="hero-fx" aria-hidden="true" />
      <div className="relative w-full py-16 md:py-20" style={{ paddingTop: 'max(4rem, calc(var(--header-height) + 1rem))' }}>
        <Container>
          <div className="max-w-2xl">
            <Breadcrumbs
              items={breadcrumbs}
              className="mb-6 text-porcelain/70 [&_a]:text-porcelain/70 [&_a:hover]:text-porcelain [&_span]:text-porcelain/70 [&_svg]:text-porcelain/50"
            />

            <span
              className="block text-caption uppercase tracking-[0.2em] font-medium mb-4"
              style={{ color: 'rgba(247,245,240,0.72)' }}
            >
              {overline}
            </span>

            <h1
              className="font-display text-porcelain font-bold"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                textWrap: 'balance',
              }}
            >
              {headline}
            </h1>

            <p
              className="mt-6 text-porcelain/80"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.6,
                maxWidth: '58ch',
              }}
            >
              {body}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button to={`${getPathForPage('contact', lang)}?form=project`} variant="light">
                {t(primaryCtaKey as never)}
              </Button>
              <Button
                to={getPathForPage('services', lang)}
                variant="outline"
                className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70"
              >
                {t(secondaryCtaKey as never)}
                <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
