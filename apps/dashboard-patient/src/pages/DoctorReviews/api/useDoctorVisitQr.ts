import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getDoctorVisitQr } from "./doctorReviewsApi";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export const doctorVisitQrKey = (visitId: number) =>
  ["patient", "doctor-visit-qr", visitId] as const;

export const useDoctorVisitQrQuery = (
  visitId: number | null,
  enabled: boolean
) => {
  const query = useQuery<Blob, ApiError>({
    queryKey: visitId
      ? doctorVisitQrKey(visitId)
      : ["patient", "doctor-visit-qr", "idle"],
    queryFn: () => {
      if (!visitId) {
        throw new Error("Missing visitId");
      }
      return getDoctorVisitQr(visitId);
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
