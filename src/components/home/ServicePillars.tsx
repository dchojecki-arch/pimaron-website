import { ArrowUpRight, Factory, ScanSearch, UserCheck, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '@/components/common/Container';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';
import { getPathForPage } from '@/config/routes';
import type { LanguageCode, PageId } from '@/types/routes';
import { useReveal } from '@/hooks/useReveal';
import { useSpotlight } from '@/hooks/useSpotlight';
import { images, srcSetFor } from '@/config/images';

interface PillarConfig {
  id: 'pillar01' | 'pillar02' | 'pillar03';
  pageId: PageId;
  image: string;
  icon: LucideIcon;
}

const pillars: PillarConfig[] = [
  { id: 'pillar01', pageId: 'residentEngineering', image: images.pillar01, icon: UserCheck },
  { id: 'pillar02', pageId: 'qualityControl', image: images.pillar02, icon: ScanSearch },
  { id: 'pillar03', pageId: 'productionOutsourcing', image: images.pillar03, icon: Factory },
];

export default function ServicePillars() {
  const { t } = useTranslation('home');
  const lang = useCurrentLanguage();

  return (
    <section className="py-section-lg bg-sand-200">
      <Container>
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="eyebrow text-ink-500">{t('pillars.overline')}</span>
            <h2 className="mt-5 text-display font-display font-bold text-ink max-w-[20ch]">
              {t('pillars.headline')}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.id} pillar={pillar} lang={lang} stagger={i + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function PillarCard({ pillar, lang, stagger }: { pillar: PillarConfig; lang: LanguageCode; stagger: number }) {
  const { t } = useTranslation('home');
  const [ref, isVisible] = useReveal<HTMLElement>();
  const spotlight = useSpotlight<HTMLElement>();
  const capabilities = t(`pillars.${pillar.id}.capabilities` as never, { returnObjects: true }) as unknown as string[];
  const Icon = pillar.icon;

  return (
    <article
      ref={ref}
      {...spotlight}
      className={`spotlight group relative flex flex-col bg-porcelain-100 border border-line rounded-lg overflow-hidden shadow-card transition-[box-shadow,border-color] duration-hover ease-premium hover:shadow-[0_18px_40px_-20px_rgba(60,90,115,0.35)] hover:border-steel/60 focus-within:border-steel focus-within:shadow-card-hover stagger-${stagger} ${
        isVisible ? 'reveal-visible' : 'reveal-init'
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={pillar.image}
          srcSet={srcSetFor(pillar.image)}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          alt=""
          width={1200}
          height={750}
          className="w-full h-full object-cover transition-transform duration-slower ease-premium group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 via-carbon/10 to-transparent" aria-hidden="true" />
        <span className="absolute top-4 left-4 font-mono text-caption-lg font-medium text-porcelain bg-carbon/60 backdrop-blur-sm px-2.5 py-1 rounded-sm">
          {t(`pillars.${pillar.id}.number` as never)}
        </span>
        <span className="absolute bottom-4 left-4 w-11 h-11 rounded-md bg-porcelain text-ink flex items-center justify-center transition-[background-color,color] duration-hover ease-premium group-hover:bg-ink group-hover:text-porcelain" aria-hidden="true">
          <Icon className="w-5 h-5 transition-transform duration-hover ease-premium group-hover:scale-110" />
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 lg:p-8">
        <h3 className="text-heading font-display font-semibold text-ink">
          {t(`pillars.${pillar.id}.title` as never)}
        </h3>
        <p className="mt-3 text-body-sm text-ink-500">
          {t(`pillars.${pillar.id}.description` as never)}
        </p>

        <ul className="mt-6 flex flex-col flex-1 border-t border-line-subtle">
          {Array.isArray(capabilities) &&
            capabilities.map((cap) => (
              <li key={cap} className="flex items-center gap-3 py-2.5 border-b border-line-subtle text-body-sm text-ink-600">
                <span className="w-1.5 h-px bg-steel flex-shrink-0" aria-hidden="true" />
                {cap}
              </li>
            ))}
        </ul>

        <Link
          to={getPathForPage(pillar.pageId, lang)}
          className="mt-6 inline-flex items-center justify-between gap-3 text-body-sm font-semibold text-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {t(`pillars.${pillar.id}.cta` as never)}
          <span className="w-9 h-9 rounded-full border border-line flex items-center justify-center transition-colors duration-hover ease-premium group-hover:bg-ink group-hover:border-ink group-hover:text-porcelain group-focus-within:bg-ink group-focus-within:text-porcelain" aria-hidden="true">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-hover ease-premium group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </Link>
      </div>
    </article>
  );
}
