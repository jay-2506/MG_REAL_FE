import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import PublicLayout from '@/components/layout/PublicLayout';
import AccountLayout from '@/components/layout/AccountLayout';
import ConsoleLayout from '@/components/layout/ConsoleLayout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import ToastContainer from '@/components/ui/Toast';
import CookieConsentBanner from '@/components/common/CookieConsentBanner';
import { Skeleton } from '@/components/ui/Skeleton';

// Route-level code splitting for Lighthouse performance
const HomePage = lazy(() => import('@/pages/public/HomePage'));
const PropertiesPage = lazy(() => import('@/pages/public/PropertiesPage'));
const PropertyDetailsPage = lazy(() => import('@/pages/public/PropertyDetailsPage'));
const ResidentialPage = lazy(() => import('@/pages/public/ResidentialPage'));
const CommercialPage = lazy(() => import('@/pages/public/CommercialPage'));
const AboutPage = lazy(() => import('@/pages/public/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/public/ServicesPage'));
const ContactPage = lazy(() => import('@/pages/public/ContactPage'));

const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('@/pages/auth/ResetPasswordPage'));

const AccountProfilePage = lazy(() => import('@/pages/account/AccountProfilePage'));
const AccountFavoritesPage = lazy(() => import('@/pages/account/AccountFavoritesPage'));
const AccountEnquiriesPage = lazy(() => import('@/pages/account/AccountEnquiriesPage'));
const AccountVisitsPage = lazy(() => import('@/pages/account/AccountVisitsPage'));

const ConsoleOverviewPage = lazy(() => import('@/pages/console/ConsoleOverviewPage'));
const ConsolePropertiesPage = lazy(() => import('@/pages/console/ConsolePropertiesPage'));
const ConsolePropertyFormPage = lazy(() => import('@/pages/console/ConsolePropertyFormPage'));
const ConsoleLeadsPage = lazy(() => import('@/pages/console/ConsoleLeadsPage'));
const ConsoleLeadDetailPage = lazy(() => import('@/pages/console/ConsoleLeadDetailPage'));
const ConsoleVisitsPage = lazy(() => import('@/pages/console/ConsoleVisitsPage'));
const ConsoleUsersPage = lazy(() => import('@/pages/console/ConsoleUsersPage'));
const ConsoleAuditLogsPage = lazy(() => import('@/pages/console/ConsoleAuditLogsPage'));

const AdminGatePage = lazy(() => import('@/pages/admin/AdminGatePage'));
const AdminOverviewPage = lazy(() => import('@/pages/admin/AdminOverviewPage'));
const AdminPropertiesPage = lazy(() => import('@/pages/admin/AdminPropertiesPage'));
const AdminPropertyFormPage = lazy(() => import('@/pages/admin/AdminPropertyFormPage'));
const AdminEnquiriesPage = lazy(() => import('@/pages/admin/AdminEnquiriesPage'));
const AdminVisitsPage = lazy(() => import('@/pages/admin/AdminVisitsPage'));

const PrivacyPolicyPage = lazy(() => import('@/pages/legal/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('@/pages/legal/TermsPage'));
const CookiePolicyPage = lazy(() => import('@/pages/legal/CookiePolicyPage'));
const DisclaimerPage = lazy(() => import('@/pages/legal/DisclaimerPage'));
const DataRequestPage = lazy(() => import('@/pages/legal/DataRequestPage'));

const NotFoundPage = lazy(() => import('@/pages/utility/NotFoundPage'));
const ServerErrorPage = lazy(() => import('@/pages/utility/ServerErrorPage'));
const MaintenancePage = lazy(() => import('@/pages/utility/MaintenancePage'));
const ConfirmationPage = lazy(() => import('@/pages/utility/ConfirmationPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="container-luxury py-24 space-y-6">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Authenticated Website Routes — visitors must sign up or log in first */}
          <Route
            element={
              <ProtectedRoute authNotice="Welcome to MG REALTY. Please sign in or create an account to enter the website.">
                <PublicLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/properties/:slug" element={<PropertyDetailsPage />} />
            <Route path="/residential" element={<ResidentialPage />} />
            <Route path="/commercial" element={<CommercialPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Legal & DPDP Policies (accessible prior to registration consent) */}
          <Route element={<PublicLayout />}>
            <Route path="/legal/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/legal/terms-and-conditions" element={<TermsPage />} />
            <Route path="/legal/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/legal/disclaimer" element={<DisclaimerPage />} />
            <Route path="/legal/data-request" element={<DataRequestPage />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Protected Customer Concierge */}
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/account/profile" replace />} />
            <Route path="profile" element={<AccountProfilePage />} />
            <Route path="favorites" element={<AccountFavoritesPage />} />
            <Route path="enquiries" element={<AccountEnquiriesPage />} />
            <Route path="visits" element={<AccountVisitsPage />} />
          </Route>

          {/* Protected Broker & Admin Console */}
          <Route
            path="/console"
            element={
              <ProtectedRoute allowedRoles={['broker', 'admin', 'super_admin']}>
                <ConsoleLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ConsoleOverviewPage />} />
            <Route path="properties" element={<ConsolePropertiesPage />} />
            <Route path="properties/new" element={<ConsolePropertyFormPage />} />
            <Route path="properties/:id/edit" element={<ConsolePropertyFormPage />} />
            <Route path="leads" element={<ConsoleLeadsPage />} />
            <Route path="leads/:id" element={<ConsoleLeadDetailPage />} />
            <Route path="visits" element={<ConsoleVisitsPage />} />
            <Route
              path="users"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                  <ConsoleUsersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="audit-logs"
              element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                  <ConsoleAuditLogsPage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Dedicated Single-Admin Panel (/admin) */}
          <Route path="/admin" element={<AdminGatePage />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="properties" element={<AdminPropertiesPage />} />
            <Route path="properties/new" element={<AdminPropertyFormPage />} />
            <Route path="properties/:id/edit" element={<AdminPropertyFormPage />} />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="visits" element={<AdminVisitsPage />} />
          </Route>

          {/* Utility States */}
          <Route path="/500" element={<ServerErrorPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
        </Routes>
      </Suspense>
      <ToastContainer />
      <CookieConsentBanner />
    </MotionConfig>
  );
}
