import { baseApi } from "@repo/api-client";

export type AdminRosterParams = {
  active?: boolean;
  q?: string;
};

export type DoctorListItem = {
  id: number;
  full_name: string;
  region: string;
  specialty: string;
  neighborhood: string;
  active?: boolean;
};

export type LabtechListItem = {
  id: number;
  full_name: string;
  region: string;
  lab_name: string;
  active?: boolean;
};

export type DoctorsListResponse = {
  count_doctors: number;
  results: DoctorListItem[];
};

export type LabtechsListResponse = {
  count_labtechs: number;
  results: LabtechListItem[];
};

const buildParams = (params?: AdminRosterParams) => {
  const query: Record<string, string | boolean> = {};
  if (params?.active !== undefined) {
    query.active = params.active;
  }
  const search = params?.q?.trim();
  if (search) {
    query.q = search;
  }
  return query;
};

export async function getDoctors(params?: AdminRosterParams) {
  const res = await baseApi.get<DoctorsListResponse>("/TabebAI/admin/doctors/", {
    params: buildParams(params),
  });
  return res.data;
}

export async function getLabtechs(params?: AdminRosterParams) {
  const res = await baseApi.get<LabtechsListResponse>("/TabebAI/admin/labtechs/", {
    params: buildParams(params),
  });
  return res.data;
}
