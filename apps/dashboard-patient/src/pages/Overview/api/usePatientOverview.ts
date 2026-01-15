import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import {
  getPatientProfile,
  updatePatientProfile,
  getPatientQrCode,
  type PatientProfile,
  type UpdatePatientProfilePayload,
} from "./patientOverviewApi";
import { usePatientProfileStore } from "@shared/hooks/state/zustand/usePatientProfileStore";
import { extractErrorMessage, type ApiError } from "@shared/hooks/api";

const PROFILE_QUERY_KEY = ["patient", "profile"] as const;
const QR_QUERY_KEY = ["patient", "qr-code"] as const;

type ProfileMutationContext = {
  previousProfile?: PatientProfile;
};

export const usePatientProfileQuery = () => {
  const query = useQuery<PatientProfile, ApiError>({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: getPatientProfile,
  });

  const setProfile = usePatientProfileStore((s) => s.setProfile);
  const clearProfile = usePatientProfileStore((s) => s.clear);

  useEffect(() => {
    if (query.data) {
      setProfile(query.data);
    }
  }, [query.data, setProfile]);

  useEffect(() => {
    if (query.isError) {
      clearProfile();
    }
  }, [query.isError, clearProfile]);

  return query;
};

export const usePatientQrCodeQuery = () =>
  useQuery<Blob, ApiError, Blob, typeof QR_QUERY_KEY>({
    queryKey: QR_QUERY_KEY,
    queryFn: getPatientQrCode,
    staleTime: 1000 * 60 * 5,
  });

export const useUpdatePatientProfileMutation = () => {
  const queryClient = useQueryClient();
  const setProfile = usePatientProfileStore((s) => s.setProfile);

  return useMutation<
    PatientProfile,
    ApiError,
    UpdatePatientProfilePayload,
    ProfileMutationContext
  >({
    mutationKey: ["patient", "profile", "update"],
    mutationFn: updatePatientProfile,

    async onMutate(updatedFields) {
      await queryClient.cancelQueries({ queryKey: PROFILE_QUERY_KEY });

      const previousProfile =
        queryClient.getQueryData<PatientProfile>(PROFILE_QUERY_KEY);

      if (previousProfile) {
        const optimistic: PatientProfile = {
          ...previousProfile,
          ...updatedFields,
        };
        queryClient.setQueryData(PROFILE_QUERY_KEY, optimistic);
        setProfile(optimistic);
      }

      return { previousProfile };
    },

    onError(error, _variables, context) {
      if (context?.previousProfile) {
        queryClient.setQueryData(PROFILE_QUERY_KEY, context.previousProfile);
        setProfile(context.previousProfile);
      }
      toast.error(extractErrorMessage(error));
    },

    onSuccess(data) {
      queryClient.setQueryData(PROFILE_QUERY_KEY, data);
      setProfile(data);
      toast.success("Profile updated successfully.");
    },

    onSettled() {
      void queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEY });
    },
  });
};
