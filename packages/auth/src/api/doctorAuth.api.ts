import { baseApi } from "@repo/api-client";
import type { DoctorLoginPayload, DoctorAuthResponse } from "../model/doctorAuth.types";

export async function doctorLogin(payload: DoctorLoginPayload) {
  const res = await baseApi.post<DoctorAuthResponse>("/TabebAI/DR/login/", payload);
  return res.data;
}
