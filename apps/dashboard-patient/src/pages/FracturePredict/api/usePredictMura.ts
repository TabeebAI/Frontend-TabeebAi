import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { predictMura, type FracturePredictionResponse } from "./predictMuraApi";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

export function usePredictMuraMutation() {
  return useMutation<FracturePredictionResponse, ApiError, File[]>({
    mutationKey: ["patient", "predict-mura"],
    mutationFn: predictMura,
    onSuccess: () => {
      toast.success("Prediction ready.");
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error));
    },
  });
}
