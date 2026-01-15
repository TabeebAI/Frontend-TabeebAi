import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";
import { listLaptechSessions, updateLaptechSession } from "./laptechSessions.api";
import type { UpdateLaptechSessionPayload } from "../model/laptechSessions.types";

const QK = {
  sessions: ["laptech-sessions"] as const,
};

export function useLaptechSessionsQuery() {
  return useQuery({
    queryKey: QK.sessions,
    queryFn: listLaptechSessions,
  });
}

export function useUpdateLaptechSessionMutation() {
  const qc = useQueryClient();

  return useMutation<unknown, ApiError, UpdateLaptechSessionPayload>({
    mutationFn: (payload) => updateLaptechSession(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QK.sessions });
      toast.success("Session updated successfully.");
    },
    onError: (e) => {
      toast.error(extractErrorMessage(e, "Failed to update session."));
    },
  });
}
