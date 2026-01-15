import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { setAuthToken, setCsrfToken } from "@repo/api-client";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import {
  adminLogin,
  type AdminAuthResponse,
  type AdminLoginPayload,
} from "@services/authApiService/adminAuth.api";

type AdminAuthOptions = {
  onLoginSuccess?: (data: AdminAuthResponse) => void;
  onLoginError?: (err: unknown) => void;
};

const getErrorMessage = (error: unknown) => {
  if (error && typeof error === "object") {
    const maybeMessage = (error as { message?: unknown }).message;
    if (typeof maybeMessage === "string") return maybeMessage;
    const responseMessage = (error as { response?: { data?: { message?: unknown } } })
      .response?.data?.message;
    if (typeof responseMessage === "string") return responseMessage;
  }
  if (error instanceof Error) return error.message;
  return "Unable to process your request. Please try again.";
};

const getAccessToken = (data: AdminAuthResponse) =>
  data.access ??
  data.token ??
  data.sessionid ??
  data.accessToken ??
  data.data?.accessToken ??
  data.data?.token ??
  null;

export function useAdminAuth(opts: AdminAuthOptions = {}) {
  const { showToaster } = useToasterContext();

  useEffect(() => {
    const storedToken = localStorage.getItem("authToken");
    if (storedToken) setAuthToken(storedToken);
  }, []);

  const loginMutation = useMutation<AdminAuthResponse, unknown, AdminLoginPayload>({
    mutationKey: ["auth", "admin", "login"],
    mutationFn: adminLogin,
    onSuccess: (data) => {
      const accessToken = getAccessToken(data);
      if (accessToken) {
        setAuthToken(accessToken);
        localStorage.setItem("authToken", accessToken);
      }
      if (typeof data.csrftoken === "string") setCsrfToken(data.csrftoken);

      showToaster({ message: "Logged in successfully.", type: "success" });
      opts.onLoginSuccess?.(data);
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
      opts.onLoginError?.(error);
    },
  });

  const logoutMutation = useMutation<void, unknown, void>({
    mutationKey: ["auth", "admin", "logout"],
    mutationFn: async () => {
      setAuthToken(null);
      setCsrfToken(null);
      localStorage.removeItem("authToken");
    },
  });

  return {
    loginMutation,
    logout: logoutMutation.mutateAsync,
    loading: loginMutation.isPending || logoutMutation.isPending,
    isAuthenticated: () => Boolean(localStorage.getItem("authToken")),
  };
}
