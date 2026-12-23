import { ArrowUpRight, Clock, Timer, Users, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { usePointerLight } from '@/hooks/usePointerLight';
import type { PortalSystem, PortalSystemId } from '@/lib/portalApi';

const icons: Record<PortalSystemId, LucideIcon> = {
  ecpPimaron: Clock,
  ecpExact: Timer,
  hr: Users,
};

interface SystemTileProps {
  system: PortalSystem;
  index: number;
}

export default function SystemTile({ system, index }: SystemTileProps) {
  const { t } = useTranslation('portal');
  const light = usePointerLight<HTMLAnchorElement>();
  const Icon = icons[system.id];

  return (
    <a
      href={system.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pg portal-tile portal-system portal-rise h-full"
      style={{ '--i': index + 1 } as React.CSSProperties}
      {...light}
    >
      <span className="portal-system__icon">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>

      <span className="flex flex-col gap-1.5">
        <span className="portal-system__name">{t(`dashboard.systems.${system.id}.name`)}</span>
        <span className="portal-muted text-[0.9375rem] leading-relaxed">
          {t(`dashboard.systems.${system.id}.description`)}
        </span>
      </span>

      <span className="portal-system__open">
        {t('dashboard.open')}
        <ArrowUpRight className="portal-system__arrow h-4 w-4" aria-hidden="true" />
        <span className="sr-only">({t('dashboard.opensInNewTab')})</span>
      </span>
    </a>
  );
}

export function SystemTileSkeleton() {
  return (
    <div className="pg portal-tile min-h-[15rem] p-6" aria-hidden="true">
      <div className="portal-skeleton h-[52px] w-[52px] !rounded-[18px]" />
      <div className="portal-skeleton mt-6 h-5 w-2/3" />
      <div className="portal-skeleton mt-3 h-4 w-full" />
    </div>
  );
}
