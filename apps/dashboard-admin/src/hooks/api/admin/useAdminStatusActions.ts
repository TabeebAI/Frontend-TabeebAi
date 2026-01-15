import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import {
  freezeDoctor,
  freezeLabtech,
  unfreezeDoctor,
  unfreezeLabtech,
  type AdminStatusResponse,
} from "@services/adminApiService/adminStatus.api";
import { DOCTORS_LIST_QUERY_KEY } from "./useDoctorsList";
import { LABTECHS_LIST_QUERY_KEY } from "./useLabtechsList";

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

export function useFreezeDoctor() {
  const queryClient = useQueryClient();
  const { showToaster } = useToasterContext();

  return useMutation<AdminStatusResponse, unknown, number>({
    mutationKey: ["admin", "doctor", "freeze"],
    mutationFn: freezeDoctor,
    onSuccess: (data) => {
      showToaster({ message: data.message ?? "Doctor has been frozen.", type: "success" });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: DOCTORS_LIST_QUERY_KEY });
    },
  });
}

export function useUnfreezeDoctor() {
  const queryClient = useQueryClient();
  const { showToaster } = useToasterContext();

  return useMutation<AdminStatusResponse, unknown, number>({
    mutationKey: ["admin", "doctor", "unfreeze"],
    mutationFn: unfreezeDoctor,
    onSuccess: (data) => {
      showToaster({
        message: data.message ?? "Doctor account has been reactivated.",
        type: "success",
      });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: DOCTORS_LIST_QUERY_KEY });
    },
  });
}

export function useFreezeLabtech() {
  const queryClient = useQueryClient();
  const { showToaster } = useToasterContext();

  return useMutation<AdminStatusResponse, unknown, number>({
    mutationKey: ["admin", "labtech", "freeze"],
    mutationFn: freezeLabtech,
    onSuccess: (data) => {
      showToaster({ message: data.message ?? "Lab technician has been frozen.", type: "success" });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: LABTECHS_LIST_QUERY_KEY });
    },
  });
}

export function useUnfreezeLabtech() {
  const queryClient = useQueryClient();
  const { showToaster } = useToasterContext();

  return useMutation<AdminStatusResponse, unknown, number>({
    mutationKey: ["admin", "labtech", "unfreeze"],
    mutationFn: unfreezeLabtech,
    onSuccess: (data) => {
      showToaster({
        message: data.message ?? "Lab technician account has been reactivated.",
        type: "success",
      });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: LABTECHS_LIST_QUERY_KEY });
    },
  });
}
