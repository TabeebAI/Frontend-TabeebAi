import { useMutation } from "@tanstack/react-query";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import { createDoctor, type CreateDoctorPayload, type CreateAdminResponse } from "@services/adminApiService/adminCreate.api";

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

export function useCreateDoctor() {
  const { showToaster } = useToasterContext();

  return useMutation<CreateAdminResponse, unknown, CreateDoctorPayload>({
    mutationKey: ["admin", "doctor", "create"],
    mutationFn: createDoctor,
    onSuccess: (data) => {
      showToaster({
        message: data.message ?? "Doctor account created successfully.",
        type: "success",
      });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
  });
}
