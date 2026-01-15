import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getPatientVisits } from "./patientVisitsApi";
import { PatientVisit } from "../model/PatientVisits.types";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export const VISITS_QUERY_KEY = ["patient", "visits"] as const;

export const usePatientVisitsQuery = () => {
  const query = useQuery<PatientVisit[], ApiError>({
    queryKey: VISITS_QUERY_KEY,
    queryFn: getPatientVisits,
    staleTime: 1000 * 60 * 2,
  });

  useEffect(() => {
    if (query.isError && query.error) {
      toast.error(extractErrorMessage(query.error));
    }
  }, [query.isError, query.error]);

  return query;
};
