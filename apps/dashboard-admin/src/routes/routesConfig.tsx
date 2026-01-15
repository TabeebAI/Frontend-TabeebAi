import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoadingScreen from "@/components/ui/loader/loadingScreen";
import MainLayout from "@layouts/MainLayout";
import AuthGuard from "@guards/AuthGuard";
import PublicGuard from "@guards/PublicGuard";

// Lazy-loaded components
const LoginPage = lazy(() => import("@pages/Auth/AdminLoginPage"));
const DoctorsListPage = lazy(() => import("@pages/Admin/DoctorsListPage"));
const LabtechsListPage = lazy(() => import("@pages/Admin/LabtechsListPage"));
const NotFoundPage = lazy(() => import("@pages/pageNotFound"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Public Routes - Login as index */}
        <Route element={<PublicGuard />}>
          <Route index element={<LoginPage />} /> 
          <Route path="/auth/login" element={<LoginPage />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<AuthGuard />}>
          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard/doctors" replace />} />
            <Route path="/dashboard" element={<Navigate to="/dashboard/doctors" replace />} />
            <Route path="/dashboard/doctors" element={<DoctorsListPage />} />
            <Route path="/dashboard/labtechs" element={<LabtechsListPage />} />
          </Route>
        </Route>

        {/* Error Routes */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

