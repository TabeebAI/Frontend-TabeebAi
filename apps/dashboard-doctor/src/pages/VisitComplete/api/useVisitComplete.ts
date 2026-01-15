import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import type { ApiError } from "@shared/hooks/api";
import { extractErrorMessage } from "@shared/hooks/api";
import { completeVisitByToken } from "./visitComplete.api";
import type { VisitCompletePayload, VisitCompleteResponse } from "../model/visitComplete.types";

export function useCompleteVisitByTokenMutation(token: string) {
  return useMutation<VisitCompleteResponse, ApiError, VisitCompletePayload>({
    mutationKey: ["doctor", "visit-complete", token, "submit"],
    mutationFn: (payload) => completeVisitByToken(token, payload),
    onSuccess: () => toast.success("Visit completed successfully."),
    onError: (e) => toast.error(extractErrorMessage(e)),
  });
}
