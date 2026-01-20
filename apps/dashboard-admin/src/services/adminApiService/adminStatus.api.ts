import { baseApi } from "@repo/api-client";

export type AdminStatusResponse = {
  message?: string;
  data?: unknown;
};

export async function freezeLabtech(id: number) {
  const res = await baseApi.post<AdminStatusResponse>(`/TabebAI/admin/frozen-labtechs/${id}/`);
  return res.data;
}

export async function unfreezeLabtech(id: number) {
  const res = await baseApi.post<AdminStatusResponse>(`/TabebAI/admin/unfreeze-labtech/${id}/`);
  return res.data;
}

export async function freezeDoctor(id: number) {
  const res = await baseApi.post<AdminStatusResponse>(`/TabebAI/admin/frozen-doctors/${id}/`);
  return res.data;
}

export async function unfreezeDoctor(id: number) {
  const res = await baseApi.post<AdminStatusResponse>(`/TabebAI/admin/unfreeze-doctor/${id}/`);
  return res.data;
}
