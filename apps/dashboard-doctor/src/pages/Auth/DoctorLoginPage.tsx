import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  AuthForm,
  AuthLayout,
  doctorLoginConfig,
  type DoctorLoginFormValues,
  useDoctorAuth,
} from "@repo/auth";

const DoctorLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginMutation } = useDoctorAuth({
    onLoginSuccess: () => {
      const from = (location.state as { from?: Location })?.from;
      navigate(from?.pathname || "/dashboard/profile-user", { replace: true });
    },
  });

  const handleSubmit = async (values: DoctorLoginFormValues) => {
    await loginMutation.mutateAsync(values);
  };

  return (
    <AuthLayout
      title="Doctor sign in"
      description="Access your dashboard and manage your patients with confidence."
      heroProps={{
        title: "Provide better care with Tabeeb",
        subtitle:
          "Stay on top of patient visits, review records, and collaborate with your team through a secure workspace.",
        systemName: "Doctor Portal",
      }}
    >
      <AuthForm
        {...doctorLoginConfig}
        isSubmitting={loginMutation.isPending}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
};

export default DoctorLoginPage;
