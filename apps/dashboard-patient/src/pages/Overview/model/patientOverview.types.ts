import type {
  PatientProfile,
} from "@shared/types/patient";

export const normalizeProfileResponse = (data: unknown): PatientProfile | null => {
  if (Array.isArray(data)) {
    return (data[0] as PatientProfile) ?? null;
  }

  if (data && typeof data === "object") {
    return data as PatientProfile;
  }

  return null;
};