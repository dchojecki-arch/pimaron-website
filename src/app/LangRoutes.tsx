import { lazy, Suspense, type ComponentType } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from '@/components/layout/MainLayout';
import PortalLayout from '@/components/portal/PortalLayout';
import AuthenticatedRoute from '@/components/portal/AuthenticatedRoute';
import Seo from '@/components/common/Seo';
import { routes } from '@/config/routes';
import type { LanguageCode, PageId } from '@/types/routes';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const ResidentEngineeringPage = lazy(() => import('@/pages/ResidentEngineeringPage'));
const QualityControlPage = lazy(() => import('@/pages/QualityControlPage'));
const ProductionOutsourcingPage = lazy(() => import('@/pages/ProductionOutsourcingPage'));
const SortingInspectionPage = lazy(() => import('@/pages/SortingInspectionPage'));
const ReworkPage = lazy(() => import('@/pages/ReworkPage'));
const ProductionSupportPage = lazy(() => import('@/pages/ProductionSupportPage'));
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage'));
const AutomotivePage = lazy(() => import('@/pages/AutomotivePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const QualityPage = lazy(() => import('@/pages/QualityPage'));
const CareersPage = lazy(() => import('@/pages/CareersPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const CookiesPage = lazy(() => import('@/pages/CookiesPage'));
const ImprintPage = lazy(() => import('@/pages/ImprintPage'));
const ThankYouPage = lazy(() => import('@/pages/ThankYouPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PortalLoginPage = lazy(() => import('@/pages/portal/PortalLoginPage'));
const PortalRequestAccessPage = lazy(() => import('@/pages/portal/PortalRequestAccessPage'));
const PortalForgotPasswordPage = lazy(() => import('@/pages/portal/PortalForgotPasswordPage'));
const PortalDashboardPage = lazy(() => import('@/pages/portal/PortalDashboardPage'));

const pageComponents: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  residentEngineering: ResidentEngineeringPage,
  qualityControl: QualityControlPage,
  productionOutsourcing: ProductionOutsourcingPage,
  sortingInspection: SortingInspectionPage,
  rework: ReworkPage,
  productionSupport: ProductionSupportPage,
  industries: IndustriesPage,
  automotive: AutomotivePage,
  about: AboutPage,
  quality: QualityPage,
  careers: CareersPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  cookies: CookiesPage,
  imprint: ImprintPage,
  thankYou: ThankYouPage,
  notFound: NotFoundPage,
};

const publicPortalRoutes: PageId[] = ['portalLogin', 'portalRequestAccess', 'portalForgotPassword'];
const protectedPortalRoutes: PageId[] = ['portalDashboard', 'portalProjects', 'portalReports', 'portalDocuments', 'portalProfile'];

function PageFallback() {
  return (
    <div className="flex items-center justify-center min-h-[100svh]" aria-live="polite">
      <div className="w-8 h-8 border-2 border-sand-300 border-t-steel rounded-full animate-spin" />
    </div>
  );
}

interface LangRoutesProps {
  lang: LanguageCode;
}

export default function LangRoutes({ lang }: LangRoutesProps) {
  const langRoutes = routes.filter(
    (r) => r.id !== 'notFound' && !publicPortalRoutes.includes(r.id) && !protectedPortalRoutes.includes(r.id),
  );

  return (
    <Routes>
      {langRoutes.map((route) => {
        const path = route.paths[lang];
        const Component = pageComponents[route.id];
        return (
          <Route
            key={`${lang}-${route.id}`}
            path={path.replace(`/${lang}`, '') || '/'}
            element={
              <MainLayout>
                <Seo pageId={route.id} />
                <Suspense fallback={<PageFallback />}>
                  <Component />
                </Suspense>
              </MainLayout>
            }
          />
        );
      })}

      {/* Public portal routes */}
      {publicPortalRoutes.map((routeId) => {
        const route = routes.find((r) => r.id === routeId)!;
        const path = route.paths[lang].replace(`/${lang}`, '');
        const Component = routeId === 'portalLogin'
          ? PortalLoginPage
          : routeId === 'portalRequestAccess'
            ? PortalRequestAccessPage
            : PortalForgotPasswordPage;
        return (
          <Route
            key={`${lang}-${routeId}`}
            path={path}
            element={
              <PortalLayout>
                <Seo pageId={routeId} forceNoindex />
                <Suspense fallback={<PageFallback />}>
                  <Component />
                </Suspense>
              </PortalLayout>
            }
          />
        );
      })}

      {/* Protected portal routes — redirect to login until auth is enabled */}
      {protectedPortalRoutes.map((routeId) => {
        const route = routes.find((r) => r.id === routeId)!;
        const path = route.paths[lang].replace(`/${lang}`, '');
        return (
          <Route
            key={`${lang}-${routeId}`}
            path={path}
            element={
              <AuthenticatedRoute>
                <PortalLayout>
                  <Seo pageId={routeId} forceNoindex />
                  <Suspense fallback={<PageFallback />}>
                    <PortalDashboardPage />
                  </Suspense>
                </PortalLayout>
              </AuthenticatedRoute>
            }
          />
        );
      })}

      {/* Portal index redirect */}
      <Route
        path="portal"
        element={<Navigate to={routes.find((r) => r.id === 'portalLogin')!.paths[lang].replace(`/${lang}`, '')} replace />}
      />

      <Route
        path="404"
        element={
          <MainLayout>
            <Seo pageId="notFound" />
            <Suspense fallback={<PageFallback />}>
              <NotFoundPage />
            </Suspense>
          </MainLayout>
        }
      />
      <Route
        path="*"
        element={
          <MainLayout>
            <Seo pageId="notFound" />
            <Suspense fallback={<PageFallback />}>
              <NotFoundPage />
            </Suspense>
          </MainLayout>
        }
      />
    </Routes>
  );
}
