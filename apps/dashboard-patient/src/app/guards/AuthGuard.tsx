import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthSession } from "@repo/auth";

export const AuthGuard: React.FC = () => {
  const token = useAuthSession((s) => s.token);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/auth/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};
