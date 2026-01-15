import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";
import { uploadSessionFile } from "./sessionUpload.api";
import type { SessionUploadPayload, SessionUploadResponse } from "../model/sessionUpload.types";

export function useSessionUploadMutation(token: string) {
  return useMutation<SessionUploadResponse, ApiError, SessionUploadPayload>({
    mutationKey: ["labtech", "session", token, "upload"],
    mutationFn: (payload) => uploadSessionFile(token, payload),
    onSuccess: () => toast.success("Analysis uploaded successfully."),
    onError: (e) => toast.error(extractErrorMessage(e)),
  });
}
