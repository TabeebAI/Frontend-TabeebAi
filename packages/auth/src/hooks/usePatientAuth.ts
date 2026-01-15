import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { patientLogin, patientRegister } from "../api";
import type {
  PatientAuthResponse,
  PatientLoginPayload,
  PatientRegisterPayload,
} from "../model";
import { useAuthSession } from "./useAuthSession";

type PatientAuthOptions = {
  onLoginSuccess?: (data: PatientAuthResponse) => void;
  onRegisterSuccess?: (data: PatientAuthResponse) => void;
  onLoginError?: (err: unknown) => void;
  onRegisterError?: (err: unknown) => void;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Unable to process your request. Please try again.";
};

export function usePatientAuth(opts: PatientAuthOptions = {}) {
  const { setPatientSession, clear } = useAuthSession();

  const loginMutation = useMutation<PatientAuthResponse, unknown, PatientLoginPayload>({
    mutationKey: ["auth", "patient", "login"],
    mutationFn: patientLogin,
    onSuccess: (data) => {
      setPatientSession(data);
      toast.success("Logged in successfully.");
      opts.onLoginSuccess?.(data);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
      opts.onLoginError?.(error);
    },
  });

  const registerMutation = useMutation<
    PatientAuthResponse,
    unknown,
    PatientRegisterPayload
  >({
    mutationKey: ["auth", "patient", "register"],
    mutationFn: patientRegister,
    onSuccess: (data) => {
      setPatientSession(data);
      toast.success("Account created successfully.");
      opts.onRegisterSuccess?.(data);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
      opts.onRegisterError?.(error);
    },
  });

  return {
    loginMutation,
    registerMutation,
    clearSession: clear,
  };
}
