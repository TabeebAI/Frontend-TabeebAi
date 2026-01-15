import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { submitVisitByToken } from "./visitToken.api";
import type { VisitSubmitPayload, VisitSubmitResponse } from "../model/visitToken.types";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export function useSubmitVisitByTokenMutation(token: string) {
  return useMutation<VisitSubmitResponse, ApiError, VisitSubmitPayload>({
    mutationKey: ["doctor", "visit-token", token, "submit"],
    mutationFn: (payload) => submitVisitByToken(token, payload),
    onSuccess: () => toast.success("Visit saved successfully."),
    onError: (e) => toast.error(extractErrorMessage(e)),
  });
}
