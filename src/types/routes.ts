export type LanguageCode = 'en' | 'de' | 'pl';

export type PageId =
  | 'home'
  | 'services'
  | 'residentEngineering'
  | 'qualityControl'
  | 'productionOutsourcing'
  | 'sortingInspection'
  | 'rework'
  | 'productionSupport'
  | 'industries'
  | 'automotive'
  | 'about'
  | 'quality'
  | 'careers'
  | 'contact'
  | 'privacy'
  | 'cookies'
  | 'imprint'
  | 'thankYou'
  | 'notFound'
  | 'portalLogin'
  | 'portalRequestAccess'
  | 'portalForgotPassword'
  | 'portalDashboard'
  | 'portalProjects'
  | 'portalReports'
  | 'portalDocuments'
  | 'portalProfile';

export type RoutePath = `/${string}`;

export interface RouteDefinition {
  id: PageId;
  paths: Record<LanguageCode, RoutePath>;
}

export interface BreadcrumbItem {
  label: string;
  pageId?: PageId;
  path?: string;
}
