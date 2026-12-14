export const images = {
  hero: '/images/hero.webp',
  automotive: '/images/pillar-outsourcing.webp',
  automotiveCard: '/images/pillar-outsourcing.webp',
  industries: 'https://images.pexels.com/photos/34718930/pexels-photo-34718930.jpeg?auto=compress&cs=tinysrgb&w=1600',
  servicesOverview: 'https://images.pexels.com/photos/32845674/pexels-photo-32845674.jpeg?auto=compress&cs=tinysrgb&w=1600',
  residentEngineering: 'https://images.pexels.com/photos/2760241/pexels-photo-2760241.jpeg?auto=compress&cs=tinysrgb&w=1600',
  qualityControl: 'https://images.pexels.com/photos/36003961/pexels-photo-36003961.jpeg?auto=compress&cs=tinysrgb&w=1600',
  productionOutsourcing: 'https://images.pexels.com/photos/34718922/pexels-photo-34718922.jpeg?auto=compress&cs=tinysrgb&w=1600',
  sortingInspection: '/images/sorting.webp',
  rework: '/images/rework.webp',
  productionSupport: '/images/production-support.webp',
  pillar01: '/images/pillar-resident.webp',
  pillar02: '/images/pillar-quality.webp',
  pillar03: '/images/pillar-outsourcing.webp',
  portalLogin: '/images/hero.webp',
  residentEngineeringCard: '/images/pillar-resident.webp',
  qualityControlCard: '/images/pillar-quality.webp',
  productionOutsourcingCard: '/images/pillar-outsourcing.webp',
  sortingInspectionCard: '/images/sorting.webp',
  reworkCard: '/images/rework.webp',
  productionSupportCard: '/images/production-support.webp',
  about: 'https://images.pexels.com/photos/32845674/pexels-photo-32845674.jpeg?auto=compress&cs=tinysrgb&w=1600',
  qualityHero: 'https://images.pexels.com/photos/36003961/pexels-photo-36003961.jpeg?auto=compress&cs=tinysrgb&w=1920',
  qualityDetail: 'https://images.pexels.com/photos/31970894/pexels-photo-31970894.jpeg?auto=compress&cs=tinysrgb&w=1600',
  qualityPersonnel: '/images/quality-intro.webp',
  qualityOem: 'https://images.pexels.com/photos/35383622/pexels-photo-35383622.jpeg?auto=compress&cs=tinysrgb&w=1600',
  qualityTools: 'https://images.pexels.com/photos/28248552/pexels-photo-28248552.jpeg?auto=compress&cs=tinysrgb&w=1600',
  qualityExperience: 'https://images.pexels.com/photos/32845674/pexels-photo-32845674.jpeg?auto=compress&cs=tinysrgb&w=1200',
  qualityIso: 'https://images.pexels.com/photos/32845692/pexels-photo-32845692.jpeg?auto=compress&cs=tinysrgb&w=1200',
  qualityTech: 'https://images.pexels.com/photos/36003970/pexels-photo-36003970.jpeg?auto=compress&cs=tinysrgb&w=1200',
  qualityOemSection: 'https://images.pexels.com/photos/34718930/pexels-photo-34718930.jpeg?auto=compress&cs=tinysrgb&w=1200',
} as const;

/**
 * Smaller copies of the local photos (same name + "-<width>.webp" in /public/images),
 * so phones download a file sized for their screen instead of the full-size original.
 */
const localVariants: Record<string, { widths: number[]; original: number }> = {
  '/images/hero.webp': { widths: [640, 1024, 1440], original: 2000 },
  '/images/pillar-outsourcing.webp': { widths: [480, 800], original: 1400 },
  '/images/pillar-quality.webp': { widths: [480, 800], original: 1400 },
  '/images/pillar-resident.webp': { widths: [480, 800], original: 1400 },
  '/images/production-support.webp': { widths: [480, 800, 1200], original: 1536 },
  '/images/rework.webp': { widths: [480, 800, 1200], original: 1600 },
  '/images/sorting.webp': { widths: [480, 800, 1200], original: 1600 },
  '/images/quality-intro.webp': { widths: [480, 800], original: 1124 },
};

/** srcSet for a local photo, or undefined for images without smaller copies (e.g. external). */
export function srcSetFor(src: string): string | undefined {
  const entry = localVariants[src];
  if (!entry) return undefined;
  const base = src.replace(/\.webp$/, '');
  return [...entry.widths.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${entry.original}w`].join(', ');
}
