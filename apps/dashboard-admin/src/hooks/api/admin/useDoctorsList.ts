import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import {
  getDoctors,
  type AdminRosterParams,
  type DoctorsListResponse,
} from "@services/adminApiService/adminDirectory.api";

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

export const DOCTORS_LIST_QUERY_KEY = ["admin", "doctors"] as const;

export function useDoctorsList(params: AdminRosterParams = {}) {
  const { showToaster } = useToasterContext();

  return useQuery<DoctorsListResponse, unknown>({
    queryKey: [...DOCTORS_LIST_QUERY_KEY, params.active ?? "all", params.q ?? ""],
    queryFn: () => getDoctors(params),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60,
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
  });
}
