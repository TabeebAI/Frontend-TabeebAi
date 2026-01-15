import { useMutation } from "@tanstack/react-query";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import { createLabtech, type CreateLabtechPayload, type CreateAdminResponse } from "@services/adminApiService/adminCreate.api";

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

export function useCreateLabtech() {
  const { showToaster } = useToasterContext();

  return useMutation<CreateAdminResponse, unknown, CreateLabtechPayload>({
    mutationKey: ["admin", "labtech", "create"],
    mutationFn: createLabtech,
    onSuccess: (data) => {
      showToaster({
        message: data.message ?? "Lab technician account created successfully.",
        type: "success",
      });
    },
    onError: (error) => {
      showToaster({ message: getErrorMessage(error), type: "error" });
    },
  });
}
