import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getDoctorProfile, patchDoctorProfile } from "./doctorProfile.api";
import type {
  DoctorProfile,
  DoctorProfileUpdatePayload,
} from "../model/doctorProfile.types";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

const PROFILE_QUERY_KEY = ["doctor", "profile"] as const;

type ProfileMutationContext = {
  previousProfile?: DoctorProfile | null;
};

export function useDoctorProfileQuery() {
  return useQuery<DoctorProfile | null, ApiError>({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: getDoctorProfile,
  });
}

export function useUpdateDoctorProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    DoctorProfile | null,
    ApiError,
    DoctorProfileUpdatePayload,
    ProfileMutationContext
  >({
    mutationKey: ["doctor", "profile", "post"],
    mutationFn: patchDoctorProfile,

    async onMutate(updatedFields) {
      await queryClient.cancelQueries({ queryKey: PROFILE_QUERY_KEY });

      const previousProfile =
        queryClient.getQueryData<DoctorProfile | null>(PROFILE_QUERY_KEY) ?? null;

      if (previousProfile) {
        const optimistic: DoctorProfile = {
          ...previousProfile,
          ...updatedFields,
        };
        queryClient.setQueryData<DoctorProfile | null>(PROFILE_QUERY_KEY, optimistic);
      }

      return { previousProfile };
    },

    onError(error, _variables, context) {
      if (context?.previousProfile !== undefined) {
        queryClient.setQueryData(PROFILE_QUERY_KEY, context.previousProfile);
      }
      toast.error(extractErrorMessage(error));
    },

    onSuccess(data) {
      queryClient.setQueryData(PROFILE_QUERY_KEY, data ?? null);
      toast.success("Profile updated successfully.");
    },

    onSettled() {
      void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEY });
    },
  });
}
