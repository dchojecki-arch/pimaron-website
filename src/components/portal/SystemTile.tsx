import { ArrowUpRight, Clock, Timer, Users, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { PortalSystem, PortalSystemId } from '@/lib/portalApi';

const icons: Record<PortalSystemId, LucideIcon> = {
  ecpPimaron: Clock,
  ecpExact: Timer,
  hr: Users,
};

interface SystemTileProps {
  system: PortalSystem;
}

export default function SystemTile({ system }: SystemTileProps) {
  const { t } = useTranslation('portal');
  const Icon = icons[system.id];

  return (
    <a
      href={system.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-6 min-h-[13rem] p-6 bg-porcelain-100 border border-sand-300 rounded-sm hover:border-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel transition-colors"
    >
      <span className="flex items-center justify-center w-11 h-11 bg-carbon text-ice rounded-sm">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>

      <span className="flex flex-col gap-1.5">
        <span className="font-display font-semibold text-heading-sm text-ink">
          {t(`dashboard.systems.${system.id}.name`)}
        </span>
        <span className="text-body-sm text-ink-500 leading-relaxed">
          {t(`dashboard.systems.${system.id}.description`)}
        </span>
      </span>

      <span className="mt-auto inline-flex items-center gap-1.5 text-body-sm font-medium text-steel">
        {t('dashboard.open')}
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          aria-hidden="true"
        />
        <span className="sr-only">({t('dashboard.opensInNewTab')})</span>
      </span>
    </a>
  );
}

export function SystemTileSkeleton() {
  return (
    <div className="min-h-[13rem] p-6 bg-porcelain-100 border border-sand-300 rounded-sm" aria-hidden="true">
      <div className="w-11 h-11 bg-sand-200 rounded-sm animate-pulse motion-reduce:animate-none" />
      <div className="mt-6 h-5 w-2/3 bg-sand-200 rounded-sm animate-pulse motion-reduce:animate-none" />
      <div className="mt-3 h-4 w-full bg-sand-200 rounded-sm animate-pulse motion-reduce:animate-none" />
    </div>
  );
}
