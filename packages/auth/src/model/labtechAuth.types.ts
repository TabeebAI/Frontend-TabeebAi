export type LabtechLoginPayload = {
  full_name: string;
  national_id: string;
  license_number: string;
};

export type LabtechAuthResponse = {
  role: "Labtech";
  user_id: number;
  access: string;
  refresh: string;
  token?: string;
  sessionid?: string;
  csrftoken?: string;
};
