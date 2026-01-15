import { baseApi } from "@repo/api-client";
import type { LabtechLoginPayload, LabtechAuthResponse } from "../model/labtechAuth.types";

export async function LabtechLogin(payload: LabtechLoginPayload) {
  const res = await baseApi.post<LabtechAuthResponse>("/TabebAI/Laptech/login/", payload);
  return res.data;
}
