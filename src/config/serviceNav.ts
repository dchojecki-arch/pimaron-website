import { Factory, Layers, ScanSearch, Settings2, UserCheck, Wrench, type LucideIcon } from 'lucide-react';

import type { PageId } from '@/types/routes';

export type ServicePageId = Extract<
  PageId,
  'residentEngineering' | 'qualityControl' | 'productionOutsourcing' | 'sortingInspection' | 'rework' | 'productionSupport'
>;

export const serviceNavItems: { pageId: ServicePageId; icon: LucideIcon }[] = [
  { pageId: 'residentEngineering', icon: UserCheck },
  { pageId: 'qualityControl', icon: ScanSearch },
  { pageId: 'productionOutsourcing', icon: Factory },
  { pageId: 'sortingInspection', icon: Layers },
  { pageId: 'rework', icon: Wrench },
  { pageId: 'productionSupport', icon: Settings2 },
];
