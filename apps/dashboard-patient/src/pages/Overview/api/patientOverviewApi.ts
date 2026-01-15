import { baseApi, TABEEB_API_BASE } from "@repo/api-client";
import type {
  PatientProfile,
  UpdatePatientProfilePayload,
} from "@shared/types/patient";
import { normalizeProfileResponse } from "../model/patientOverview.types";

export type { PatientProfile, UpdatePatientProfilePayload } from "@shared/types/patient";


const PROFILE_ENDPOINT = "/TabebAI/overview/profile/";
const QR_CODE_ENDPOINT = "/TabebAI/QRcode";


export async function getPatientProfile(): Promise<PatientProfile> {
  const res = await baseApi.get<PatientProfile[] | PatientProfile>(PROFILE_ENDPOINT);
  const profile = normalizeProfileResponse(res.data);

  if (!profile) {
    throw new Error("Profile not found");
  }

  return profile;
}

export async function updatePatientProfile(
  payload: UpdatePatientProfilePayload
): Promise<PatientProfile> {
  const res = await baseApi.post<PatientProfile[] | PatientProfile>(PROFILE_ENDPOINT, payload);
  return normalizeProfileResponse(res.data) ?? { ...payload, id: 0 };
}

export async function getPatientQrCode(): Promise<Blob> {
  const res = await baseApi.get<Blob>(QR_CODE_ENDPOINT, {
    responseType: "blob",
  });

  return res.data;
}

export const PATIENT_QR_CODE_URL = `${TABEEB_API_BASE}${QR_CODE_ENDPOINT}`;
