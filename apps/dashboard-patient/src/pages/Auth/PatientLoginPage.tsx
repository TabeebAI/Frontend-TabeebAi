import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  AuthForm,
  AuthLayout,
  patientLoginConfig,
  type PatientLoginFormValues,
  usePatientAuth,
} from "@repo/auth";
import { PATIENT_ID_STORAGE_KEY } from "@shared/config/storageKeys";

const PatientLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginMutation } = usePatientAuth({
    onLoginSuccess: (data) => {
      if (typeof data.user_id === "number") {
        localStorage.setItem(PATIENT_ID_STORAGE_KEY, String(data.user_id));
      } else {
        localStorage.removeItem(PATIENT_ID_STORAGE_KEY);
      }
      const from = (location.state as { from?: Location })?.from;
      navigate(from?.pathname || "/dashboard/profile-user", { replace: true });
    },
  });

  const handleSubmit = async (values: PatientLoginFormValues) => {
    await loginMutation.mutateAsync(values);
  };

  return (
    <AuthLayout
      title="Welcome Back"
      description="Please write your details to your medical file"
      switchQuestion="Don't have an account?"
      switchActionLabel="Register Now"
      onSwitchMode={() => navigate("/auth/register")}
    >
      <AuthForm
        {...patientLoginConfig}
        isSubmitting={loginMutation.isPending}
        onSubmit={handleSubmit}
        footerSlot={
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span className="ml-2 text-slate-600">Remember me</span>
            </label>
            <button type="button" className="font-medium text-teal-600 hover:text-teal-700">
              Forgot password?
            </button>
          </div>
        }
      />
    </AuthLayout>
  );
};

export default PatientLoginPage;
