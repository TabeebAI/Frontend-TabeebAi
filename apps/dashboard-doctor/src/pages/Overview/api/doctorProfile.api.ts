import { baseApi } from "@repo/api-client";
import type { DoctorProfile, DoctorProfileUpdatePayload } from "../model/doctorProfile.types";

const PROFILE_URL = "/TabebAI/DR/OverView/profile/";

function normalizeProfile(data: unknown): DoctorProfile | null {
  if (Array.isArray(data)) return (data[0] as DoctorProfile) ?? null;
  return (data as DoctorProfile) ?? null;
}

export async function getDoctorProfile(): Promise<DoctorProfile | null> {
  const res = await baseApi.get(PROFILE_URL);
  return normalizeProfile(res.data);
}

export async function patchDoctorProfile(
  payload: DoctorProfileUpdatePayload
): Promise<DoctorProfile | null> {
  const res = await baseApi.post(PROFILE_URL, payload, {
    headers: { "Content-Type": "application/json" },
  });
  return normalizeProfile(res.data);
}
