import { baseApi, TABEEB_API_BASE } from "@repo/api-client";
import type { LaptechSession, UpdateLaptechSessionPayload } from "../model/laptechSessions.types";

export async function listLaptechSessions(): Promise<LaptechSession[]> {
  const res = await baseApi.get<LaptechSession[]>("/list/session/laptech/");
  return res.data ?? [];
}

export async function updateLaptechSession(payload: UpdateLaptechSessionPayload) {
  const fd = new FormData();
  fd.append("Analysis_Explanation", payload.Analysis_Explanation);

  if (payload.file) fd.append("file", payload.file);

  const res = await baseApi.post(
    `/update/session/laptech/${payload.sessionId}`,
    fd,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data;
}

export const LAPTECH_API_BASE =
  (baseApi.defaults.baseURL as string | undefined) ?? TABEEB_API_BASE;
