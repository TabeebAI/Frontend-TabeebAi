import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import { getDoctorReviews } from "./doctorReviewsApi";
import type { DoctorReview } from "../model/doctorReviews.types";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export const DOCTOR_REVIEWS_QUERY_KEY = ["patient", "doctor-reviews"] as const;

export const useDoctorReviewsQuery = () => {
  const query = useQuery<DoctorReview[], ApiError>({
    queryKey: DOCTOR_REVIEWS_QUERY_KEY,
    queryFn: getDoctorReviews,
    staleTime: 1000 * 60 * 2,
  });

  useEffect(() => {
    if (query.isError && query.error) {
      toast.error(extractErrorMessage(query.error));
    }
  }, [query.isError, query.error]);

  return query;
};
