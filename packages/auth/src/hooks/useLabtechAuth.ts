import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { LabtechLogin } from "../api";
import type { LabtechAuthResponse, LabtechLoginPayload } from "../model";
import { useAuthSession } from "./useAuthSession";

type LabtechAuthOptions = {
  onLoginSuccess?: (data: LabtechAuthResponse) => void;
  onLoginError?: (err: unknown) => void;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Unable to process your request. Please try again.";
};

export function useLabtechAuth(opts: LabtechAuthOptions = {}) {
  const { setLabtechSession, clear } = useAuthSession();

  const loginMutation = useMutation<LabtechAuthResponse, unknown, LabtechLoginPayload>({
    mutationKey: ["auth", "Labtech", "login"],
    mutationFn: LabtechLogin,
    onSuccess: (data) => {
      setLabtechSession(data);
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
