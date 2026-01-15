import { baseApi } from "@repo/api-client";
import type { DoctorVisit } from "../model/doctorVisits.types";

const VISITS_URL = "/TabebAI/Doctor/visits/";

export async function getDoctorVisits(): Promise<DoctorVisit[]> {
  const res = await baseApi.get<DoctorVisit[]>(VISITS_URL);
  return Array.isArray(res.data) ? res.data : [];
}
