import { JSX, lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import NotFound from "@pages/NotFound/NotFound";
import PatientDashboardLayout from "@layouts/PatientDashboardLayout";
import { AuthGuard } from "./guards/AuthGuard";
import { PublicGuard } from "./guards/PublicGuard";
import Loader from "@components/ui/Loader";

// Lazy pages
const PatientLoginPage = lazy(() => import("@pages/Auth/PatientLoginPage"));
const PatientRegisterPage = lazy(
  () => import("@pages/Auth/PatientRegisterPage")
);
const PatientOverviewPage = lazy(
  () => import("@pages/Overview/PatientOverviewPage")
);
const PatientAnalyticsPage = lazy(
  () => import("@pages/Analytics/PatientAnalyticsPage")
);
const PatientChatBotPage = lazy(
  () => import("@pages/Chatbot/PatientChatBotPage")
);
const PatientVisitsPage = lazy(
  () => import("@pages/Visits/PatientVisitsPage")
);
const PatientTestsPage = lazy(
  () => import("@pages/PatientTests/PatientTestsPage")
);
const DoctorReviewsPage = lazy(
  () => import("@pages/DoctorReviews/DoctorReviewsPage")
);
const PatientFracturePredictPage = lazy(
  () => import("@pages/FracturePredict/PatientFracturePredictPage")
);

// Small helper to wrap elements with Suspense + loader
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
  // Public auth routes
  {
    path: "/",
    element: <PublicGuard />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      {
        path: "auth",
        children: [
          { index: true, element: <Navigate to="login" replace /> },
          { path: "login", element: withSuspense(<PatientLoginPage />) },
          { path: "register", element: withSuspense(<PatientRegisterPage />) },
        ],
      },
    ],
  },

  // Private dashboard routes
  {
    element: <AuthGuard />,
    children: [
      {
        path: "dashboard",
        element: <PatientDashboardLayout />,
        children: [
          {
            path: "profile-user",
            element: withSuspense(<PatientOverviewPage />),
          },
          {
            path: "Analytics",
            element: withSuspense(<PatientAnalyticsPage />),
          },
          {
            path: "chat-bot",
            element: withSuspense(<PatientChatBotPage  />),
          },
          {
            path: "Reviews",
            element: withSuspense(<DoctorReviewsPage />),
          },
          {
            path: "visits",
            element: withSuspense(<PatientVisitsPage />),
          },
          {
            path: "tests",
            element: withSuspense(<PatientTestsPage />),
          },
          {
            path: "fracture-predict",
            element: withSuspense(<PatientFracturePredictPage />),
          },
        ],
      },
    ],
  },

  // Fallback
  { path: "*", element: <NotFound /> },
]);
