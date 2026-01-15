import { baseApi } from "@repo/api-client";
import type {
  PatientAuthResponse,
  PatientLoginPayload,
  PatientRegisterPayload,
} from "../model/patientAuth.types";

export async function patientLogin(payload: PatientLoginPayload) {
  const res = await baseApi.post<PatientAuthResponse>("/TabebAI/Patient/login/", payload);
  return res.data;
}

export async function patientRegister(payload: PatientRegisterPayload) {
  const res = await baseApi.post<PatientAuthResponse>("/TabebAI/Registration/", payload);
  return res.data;
}
