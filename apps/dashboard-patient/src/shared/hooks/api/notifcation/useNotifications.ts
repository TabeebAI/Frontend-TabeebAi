import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import { getNotifications } from "./notificationsApi";
import type { Notification } from "@shared/types/notification";
import { extractErrorMessage, type ApiError } from "../apiError";

export const NOTIFICATIONS_QUERY_KEY = ["patient", "notifications"] as const;

export const useNotificationsQuery = () => {
  const query = useQuery<Notification[], ApiError>({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: getNotifications,
    staleTime: 1000 * 60,
  });

  useEffect(() => {
    if (query.isError && query.error) {
      toast.error(extractErrorMessage(query.error));
    }
  }, [query.isError, query.error]);

  return query;
};
