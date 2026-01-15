import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { doctorLogin } from "../api";
import type { DoctorAuthResponse, DoctorLoginPayload } from "../model";
import { useAuthSession } from "./useAuthSession";

type DoctorAuthOptions = {
  onLoginSuccess?: (data: DoctorAuthResponse) => void;
  onLoginError?: (err: unknown) => void;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Unable to process your request. Please try again.";
};

export function useDoctorAuth(opts: DoctorAuthOptions = {}) {
  const { setDoctorSession, clear } = useAuthSession();

  const loginMutation = useMutation<DoctorAuthResponse, unknown, DoctorLoginPayload>({
    mutationKey: ["auth", "doctor", "login"],
    mutationFn: doctorLogin,
    onSuccess: (data) => {
      setDoctorSession(data);
      toast.success("Welcome back, doctor.");
      opts.onLoginSuccess?.(data);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
      opts.onLoginError?.(error);
    },
  });

  return {
    loginMutation,
    clearSession: clear,
  };
}
