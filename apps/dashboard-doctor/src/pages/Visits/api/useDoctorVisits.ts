import { useQuery } from "@tanstack/react-query";
import { getDoctorVisits } from "./doctorVisits.api";
import type { DoctorVisit } from "../model/doctorVisits.types";
import type { ApiError } from "@shared/hooks/api";

export const DOCTOR_VISITS_QUERY_KEY = ["doctor", "visits"] as const;

export function useDoctorVisitsQuery() {
  return useQuery<DoctorVisit[], ApiError>({
    queryKey: DOCTOR_VISITS_QUERY_KEY,
    queryFn: getDoctorVisits,
    staleTime: 1000 * 30,
    select: (rows) =>
      [...rows].sort((a, b) => +new Date(b.created) - +new Date(a.created)),
  });
}
