export type DoctorLoginPayload = {
  full_name: string;
  national_id: string;
  license_number: string;
};

export type DoctorAuthResponse = {
  role: "doctor";
  user_id: number;
  access: string;
  refresh: string;
  token?: string;
  sessionid?: string;
  csrftoken?: string;
};
