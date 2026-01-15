import { baseApi } from "@repo/api-client";
import type { SessionUploadPayload, SessionUploadResponse } from "../model/sessionUpload.types";

export async function uploadSessionFile(token: string, payload: SessionUploadPayload) {
  const fd = new FormData();
  fd.append("file", payload.file);
  fd.append("Analysis_Explanation", payload.Analysis_Explanation);

  const res = await baseApi.post<SessionUploadResponse>(`/session/${token}/`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
}
