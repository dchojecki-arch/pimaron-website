import { useTranslation } from 'react-i18next';

import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { useReveal } from '@/hooks/useReveal';
import { getPathForPage } from '@/config/routes';
import { images } from '@/config/images';

function MeasurementGrid() {
  return (
    <svg
      className="absolute right-0 top-0 h-full w-1/2 pointer-events-none hidden lg:block measurement-grid"
      viewBox="0 0 400 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Horizontal lines */}
      <line x1="40" y1="60" x2="360" y2="60" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="60" y1="140" x2="380" y2="140" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="30" y1="220" x2="350" y2="220" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="50" y1="300" x2="370" y2="300" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="40" y1="400" x2="360" y2="400" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />

      {/* Vertical lines */}
      <line x1="80" y1="30" x2="80" y2="470" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="160" y1="40" x2="160" y2="460" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="240" y1="20" x2="240" y2="480" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="300" y1="50" x2="300" y2="450" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="350" y1="35" x2="350" y2="465" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />

      {/* Crosshair circle */}
      <circle cx="240" cy="220" r="12" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="240" y1="204" x2="240" y2="236" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
      <line x1="224" y1="220" x2="256" y2="220" stroke="currentColor" strokeWidth="0.5" className="text-ice/20" />
    </svg>
  );
}

export default function QualityHero() {
  const { t } = useTranslation(['quality', 'common']);
  const lang = useCurrentLanguage();
  const [ref, visible] = useReveal<HTMLDivElement>();

  const breadcrumbItems = [
    {
      label: t('common:companyName', { ns: 'common' }),
      path: getPathForPage('home', lang),
    },
    {
      label: t('title'),
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-carbon min-h-[600px] md:min-h-[700px] lg:min-h-[80vh] flex items-end"
    >
      {/* Background image with zoom */}
      <div className="absolute inset-0">
        <img
          src={images.qualityHero}
          alt=""
          width={1920}
          height={1280}
          className="w-full h-full object-cover hero-image-zoom"
          style={{ objectPosition: 'center 40%' }}
          loading="eager"
          fetchPriority="high"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/80 via-carbon/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-transparent to-transparent" />
        <div className="hero-fx" aria-hidden="true" />
      </div>

      {/* SVG measurement grid */}
      <MeasurementGrid />

      {/* Content */}
      <div
        ref={ref}
        className={`relative w-full pb-16 md:pb-20 lg:pb-24 pt-20 md:pt-24 ${visible ? 'reveal-visible' : 'reveal-init'}`}
      >
        <Container>
          <div className="max-w-2xl">
            {/* Breadcrumbs */}
            <div className="[&_a]:text-porcelain/70 [&_a:hover]:text-porcelain [&_span]:text-porcelain/70 [&_li]:text-porcelain/90">
              <Breadcrumbs items={breadcrumbItems} className="mb-6" />
            </div>

            {/* Eyebrow */}
            <span className={`block text-caption uppercase tracking-[0.15em] text-ice font-medium mb-5 stagger-1 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
              {t('hero.eyebrow')}
            </span>

            {/* H1 – only h1 on the page */}
            <h1 className={`text-display sm:text-[3.5rem] lg:text-[4rem] font-display font-bold text-porcelain leading-[1.1] stagger-2 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
              {t('hero.headline')}
            </h1>

            {/* Lead paragraph */}
            <p className={`mt-6 text-body-lg text-porcelain/90 max-w-xl stagger-3 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
              {t('hero.lead')}
            </p>

            {/* Supporting text */}
            <p className={`mt-4 text-body text-porcelain/80 max-w-lg stagger-4 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
              {t('hero.supporting')}
            </p>

            {/* CTAs */}
            <div className={`mt-8 flex flex-col sm:flex-row gap-4 stagger-5 ${visible ? 'reveal-visible' : 'reveal-init'}`}>
              <Button
                to={`${getPathForPage('contact', lang)}?form=project&subject=quality`}
                variant="ice"
              >
                {t('hero.ctaPrimary')}
              </Button>
              <Button
                to={getPathForPage('services', lang)}
                variant="outline"
                className="!border-porcelain/50 !text-porcelain hover:!bg-porcelain hover:!text-ink"
              >
                {t('hero.ctaSecondary')}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
