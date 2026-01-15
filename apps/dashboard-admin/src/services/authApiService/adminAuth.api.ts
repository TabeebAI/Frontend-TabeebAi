import { baseApi } from "@repo/api-client";

export type AdminLoginPayload = {
  username: string;
  password: string;
};

export type AdminAuthResponse = {
  access?: string;
  token?: string;
  sessionid?: string;
  csrftoken?: string;
  accessToken?: string;
  data?: {
    accessToken?: string;
    token?: string;
  };
};

export async function adminLogin(payload: AdminLoginPayload) {
  const res = await baseApi.post<AdminAuthResponse>("/TabebAI/login/", payload);
  return res.data;
}
