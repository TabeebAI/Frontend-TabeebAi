import { Navigate, Outlet } from "react-router-dom";
import { useAdminAuth } from "@hooks/api/auth/useAdminAuth";

export default function PublicGuard() {
  const { isAuthenticated } = useAdminAuth();
  return !isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/dashboard/create-doctor" replace />
  );
}
