import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  AuthForm,
  AuthLayout,
  LabtechLoginConfig,
  type LabtechLoginFormValues,
  useLabtechAuth,
} from "@repo/auth";

const LabtechLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginMutation } = useLabtechAuth({
    onLoginSuccess: () => {
      const from = (location.state as { from?: Location })?.from;
      navigate(from?.pathname || "/dashboard/profile-user", { replace: true });
    },
  });

  const handleSubmit = async (values: LabtechLoginFormValues) => {
    await loginMutation.mutateAsync(values);
  };

  return (
    <AuthLayout
      title="Labtech sign in"
      description="Access your dashboard and manage your patients with confidence."
      heroProps={{
        title: "Provide better care with Tabeeb",
        subtitle:
          "Stay on top of patient visits, review records, and collaborate with your team through a secure workspace.",
        systemName: "Labtech Portal",
      }}
    >
      <AuthForm
        {...LabtechLoginConfig}
        isSubmitting={loginMutation.isPending}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
};

export default LabtechLoginPage;
