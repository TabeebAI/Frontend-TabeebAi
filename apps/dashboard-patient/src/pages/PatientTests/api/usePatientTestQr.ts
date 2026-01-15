import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getPatientTestQr } from "./patientTestsApi";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export const patientTestQrKey = (visitId: number | null) =>
  ["patient", "tests", "visit-qr", visitId] as const;

export const usePatientTestQrQuery = (
  visitId: number | null,
  enabled: boolean
) => {
  const query = useQuery<Blob, ApiError>({
    queryKey: patientTestQrKey(visitId),
    queryFn: () => {
      if (!visitId) {
        throw new Error("Missing visitId");
      }
      return getPatientTestQr(visitId);
    },
    enabled: enabled && !!visitId,
  });

  useEffect(() => {
    if (query.isError && query.error) {
      toast.error(extractErrorMessage(query.error));
    }
  }, [query.isError, query.error]);

  return query;
};
