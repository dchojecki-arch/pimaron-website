import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import Button from '@/components/common/Button';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import { images, srcSetFor } from '@/config/images';
import { trackEvent } from '@/lib/analytics';
import { prefersReducedMotion } from '@/lib/motion';

const PARALLAX_FACTOR = 0.12;

function useHeroParallax() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(min-width: 1024px)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      el.style.transform = `translate3d(0, ${(y * PARALLAX_FACTOR).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

export default function Hero() {
  const { t } = useTranslation(['home', 'common']);
  const lang = useCurrentLanguage();
  const parallaxRef = useHeroParallax();

  return (
    <section
      className="relative overflow-hidden bg-carbon"
      style={{ minHeight: 'calc(100svh - var(--header-height, 76px))' }}
    >
      <div ref={parallaxRef} className="hero-parallax absolute inset-x-0 top-0 -bottom-[14%] will-change-transform">
        <img
          src={images.hero}
          srcSet={srcSetFor(images.hero)}
          sizes="100vw"
          alt=""
          width={2000}
          height={1333}
          className="w-full h-full object-cover hero-image-zoom"
          style={{ objectPosition: 'center 40%' }}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-carbon/60 to-transparent" />
      <div className="hero-fx" aria-hidden="true" />

      <div className="relative w-full flex items-end min-h-[inherit] pb-16 md:pb-24 lg:pb-28 pt-20 md:pt-24">
        <div className="container-base">
          <div className="max-w-[720px]">
            <span className="hero-seq eyebrow text-porcelain/80 mb-6" style={{ '--seq': 0 } as React.CSSProperties}>
              {t('home:hero.serviceLine')}
            </span>

            <h1 className="hero-title font-display text-porcelain font-bold">
              <span className="hero-line" style={{ '--seq': 1 } as React.CSSProperties}>
                <span>{t('home:hero.headlineLine1')}</span>
              </span>{' '}
              <span className="hero-line" style={{ '--seq': 2 } as React.CSSProperties}>
                <span>{t('home:hero.headlineLine2')}</span>
              </span>
            </h1>

            <p className="hero-seq mt-6 max-w-[58ch] text-body-lg text-porcelain/85" style={{ '--seq': 4 } as React.CSSProperties}>
              {t('home:hero.paragraph')}
            </p>

            <div className="hero-seq mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4" style={{ '--seq': 5 } as React.CSSProperties}>
              <Button
                to={`${getPathForPage('contact', lang)}?form=project`}
                variant="primary"
                magnetic
                className="!bg-porcelain !text-ink hover:!bg-porcelain-200"
                onClick={() => trackEvent('project_cta_click', { cta_location: 'hero' })}
              >
                {t('home:hero.primaryCta')}
                <ArrowRight className="ml-2 w-4 h-4 btn-arrow" aria-hidden="true" />
              </Button>
              <Button
                to={getPathForPage('services', lang)}
                variant="outline"
                className="!border-porcelain/40 !text-porcelain hover:!bg-porcelain/10 hover:!border-porcelain/70"
              >
                {t('home:hero.secondaryCta')}
              </Button>
            </div>

            <p className="hero-seq mt-8 text-body-sm text-porcelain/70" style={{ '--seq': 6 } as React.CSSProperties}>
              {t('home:hero.careersPrompt')}{' '}
              <Link
                to={getPathForPage('careers', lang)}
                className="font-medium text-porcelain underline decoration-porcelain/40 underline-offset-4 hover:decoration-porcelain transition-colors"
              >
                {t('home:hero.careersLink')}
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="scroll-cue hidden md:block" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-steel to-transparent" />
    </section>
  );
}
