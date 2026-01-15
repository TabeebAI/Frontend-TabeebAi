import React from "react";
import { useNavigate } from "react-router-dom";
import {
  AuthForm,
  AuthLayout,
  patientRegisterConfig,
  type PatientRegisterFormValues,
  usePatientAuth,
} from "@repo/auth";

const PatientRegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerMutation } = usePatientAuth({
    onRegisterSuccess: () => navigate("/dashboard/profile-user", { replace: true }),
  });

  const handleSubmit = async (values: PatientRegisterFormValues) => {
    await registerMutation.mutateAsync(values);
  };

  return (
    <AuthLayout
      title="Join Us"
      description="Create a new account to monitor your health status."
      switchQuestion="Already have an account?"
      switchActionLabel="Login"
      onSwitchMode={() => navigate("/auth/login")}
    >
      <AuthForm
        {...patientRegisterConfig}
        isSubmitting={registerMutation.isPending}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
};

export default PatientRegisterPage;
