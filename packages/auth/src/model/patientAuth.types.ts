export type PatientAuthResponse = {
  access: string;
  refresh: string;
  role?: "patient";
  user_id?: number;
  user?: {
    username: string;
    email: string;
  };
  token?: string;
  sessionid?: string;
  csrftoken?: string;
};

export type PatientLoginPayload = {
  username: string;
  email: string;
  password: string;
};

export type PatientRegisterPayload = {
  username: string;
  email: string;
  password1: string;
  password2: string;
};
