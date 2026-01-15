import { JSX, lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

import NotFound from '@pages/NotFound/NotFound';
import { LabtechDashboardLayout } from '@layouts/index';
import { AuthGuard } from './guards/AuthGuard';
import { PublicGuard } from './guards/PublicGuard';
import Loader from '@components/ui/Loader';

const LabtechLoginPage = lazy(() => import('@pages/Auth/LabtechLoginPage'));
const ScanVisitQrPage = lazy(() => import('@pages/ScanVisitQr/ScanVisitQrPage'));
const SessionUploadPage = lazy(() => import('@pages/SessionUpload/SessionUploadPage'));
const LaptechSessionsPage = lazy(() => import('@pages/LaptechSessions/LaptechSessionsPage'));

const withSuspense = (element: JSX.Element) => (
  <Suspense
    fallback={
      <div className="flex h-full min-h-[60vh] items-center justify-center">
        <Loader />
      </div>
    }
  >
    {element}
  </Suspense>
);

export const router = createBrowserRouter([
  // Public routes
  {
    path: '/',
    element: <PublicGuard />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      {
        path: 'auth',
        children: [
          { index: true, element: <Navigate to="login" replace /> },
          { path: 'login', element: withSuspense(<LabtechLoginPage />) },
        ],
      },
    ],
  },

  {
    element: <AuthGuard />,
    children: [
      {
        path: 'session/:token',
        element: withSuspense(<SessionUploadPage />),
      },
      {
        path: 'dashboard',
        element: <LabtechDashboardLayout />,
        children: [
          { index: true, element: <Navigate to="scan-visit" replace /> },
          { path: 'scan-visit', element: withSuspense(<ScanVisitQrPage />) },
          { path: 'laptech-sessions', element: withSuspense(<LaptechSessionsPage />) },
        ],
      },
    ],
  },

  { path: '*', element: <NotFound /> },
]);
