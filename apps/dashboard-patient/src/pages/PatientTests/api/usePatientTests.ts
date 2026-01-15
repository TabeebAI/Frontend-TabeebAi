import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getPatientTests } from "./patientTestsApi";
import { PatientTest } from "../model/patientTests.types";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

const TESTS_QUERY_KEY = ["patient", "tests"] as const;

export const usePatientTestsQuery = () => {
  const query = useQuery<PatientTest[], ApiError>({
    queryKey: TESTS_QUERY_KEY,
    queryFn: getPatientTests,
  });

  useEffect(() => {
    if (query.isError && query.error) {
      toast.error(extractErrorMessage(query.error));
    }
  }, [query.isError, query.error]);

  return query;
};
