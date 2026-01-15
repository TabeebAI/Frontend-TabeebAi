import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthSession } from "@repo/auth";

export const PublicGuard: React.FC = () => {
  const token = useAuthSession((s) => s.token);

  if (token) {
    return <Navigate to="/dashboard/overview/profile-user" replace />;
  }

  return <Outlet />;
};
