import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, User } from "lucide-react";
import {
  AuthForm,
  AuthLayout,
  type AuthFormField,
} from "@repo/auth";
import { useAdminAuth } from "@hooks/api/auth/useAdminAuth";

type AdminLoginFormValues = {
  username: string;
  password: string;
};

const adminLoginConfig = {
  initialValues: {
    username: "",
    password: "",
  } satisfies AdminLoginFormValues,
  submitLabel: "Sign in",
  fields: [
    {
      name: "username",
      label: "Username",
      type: "text",
      icon: User,
      placeholder: "kk",
      required: true,
      validate: (value: string) => (!value.trim() ? "Username is required." : undefined),
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      icon: Lock,
      placeholder: "m12345m6",
      autoComplete: "current-password",
      required: true,
      validate: (value: string) => (!value.trim() ? "Password is required." : undefined),
    },
  ] satisfies Array<AuthFormField<AdminLoginFormValues>>,
};

const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginMutation } = useAdminAuth({
    onLoginSuccess: () => {
      const from = (location.state as { from?: Location })?.from;
      navigate(from?.pathname || "/dashboard/profile-user", { replace: true });
    },
  });

  const handleSubmit = async (values: AdminLoginFormValues) => {
    await loginMutation.mutateAsync(values);
  };

  return (
    <AuthLayout
      title="Admin sign in"
      description="Access your dashboard and manage your workspace with confidence."
      heroProps={{
        title: "Provide better care with Tabeeb",
        subtitle:
          "Stay on top of patient visits, review records, and collaborate with your team through a secure workspace.",
        systemName: "Admin Portal",
      }}
    >
      <AuthForm
        {...adminLoginConfig}
        isSubmitting={loginMutation.isPending}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
};

export default AdminLoginPage;
