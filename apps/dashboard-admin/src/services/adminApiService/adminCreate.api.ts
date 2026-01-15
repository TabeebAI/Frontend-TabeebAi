import { baseApi } from "@repo/api-client";

export type CreateDoctorPayload = {
  full_name: string;
  gender: "M" | "F";
  specialty: string;
  license_number: string;
  phone: string;
  national_id: string;
  region: string;
  neighborhood: string;
};

export type CreateLabtechPayload = {
  full_name: string;
  gender: "M" | "F";
  license_number: string;
  phone: string;
  national_id: string;
  region: string;
  lab_name: string;
};

export type CreateAdminResponse = {
  message?: string;
  data?: unknown;
};

export async function createDoctor(payload: CreateDoctorPayload) {
  const res = await baseApi.post<CreateAdminResponse>("/TabebAI/CreateDoctor/", payload);
  return res.data;
}

export async function createLabtech(payload: CreateLabtechPayload) {
  const res = await baseApi.post<CreateAdminResponse>("/TabebAI/CreateLaptech/", payload);
  return res.data;
}
