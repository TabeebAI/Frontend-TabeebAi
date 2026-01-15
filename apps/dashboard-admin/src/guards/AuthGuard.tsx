import { Navigate, Outlet } from "react-router-dom";
import { useAdminAuth } from "@hooks/api/auth/useAdminAuth";

export default function AuthGuard() {
  const { isAuthenticated } = useAdminAuth();

  return isAuthenticated() ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
