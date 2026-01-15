import { baseApi } from "@repo/api-client";
import { PatientVisit, RawPatientVisit, mapVisit } from "../model/PatientVisits.types";

const VISITS_ENDPOINT = "/TabebAI/Patient/visits/";

export async function getPatientVisits(): Promise<PatientVisit[]> {
  const res = await baseApi.get<RawPatientVisit[]>(VISITS_ENDPOINT);
  return res.data.map(mapVisit);
}