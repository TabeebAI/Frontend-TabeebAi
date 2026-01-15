import { JSX, lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import NotFound from "@pages/NotFound/NotFound";
import { DoctorDashboardLayout } from "@layouts/index";
import { AuthGuard } from "./guards/AuthGuard";
import { PublicGuard } from "./guards/PublicGuard";
import Loader from "@components/ui/Loader";

const DoctorLoginPage = lazy(() => import("@pages/Auth/DoctorLoginPage"));
const OverviewPage = lazy(() => import("@pages/Overview/ProfilePage"));
const VisitPage = lazy(() => import("@pages/Visits/DoctorVisitsPage"));
const ScanVisitQrPage = lazy(() => import("@pages/ScanVisitQr/ScanVisitQrPage"));
const VisitTokenPage = lazy(() => import("@pages/VisitToken/VisitTokenPage"));
const VisitCompletePage = lazy(() => import("@pages/VisitComplete/VisitCompletePage"));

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
    path: "/",
    element: <PublicGuard />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      {
        path: "auth",
        children: [
          { index: true, element: <Navigate to="login" replace /> },
          { path: "login", element: withSuspense(<DoctorLoginPage />) },
        ],
      },
    ],
  },

  {
    element: <AuthGuard />,
    children: [
      {
        path: "visit/token/:token",
        element: withSuspense(<VisitTokenPage />),
      },
      {
        path: "visit/complete/:token",
        element: withSuspense(<VisitCompletePage />),
      },
      {
        path: "dashboard",
        element: <DoctorDashboardLayout />,
        children: [
          { index: true, element: <Navigate to="overview/profile-user" replace /> },

          { path: "overview/profile-user", element: withSuspense(<OverviewPage />) },
          { path: "visits", element: withSuspense(<VisitPage />) },
          { path: "scan-visit", element: withSuspense(<ScanVisitQrPage />) },
        ],
      },
    ],
  },

  { path: "*", element: <NotFound /> },
]);
