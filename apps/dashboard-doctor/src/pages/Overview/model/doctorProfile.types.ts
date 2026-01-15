export type DoctorProfile = {
  id: number;
  full_name: string;
  gender: "M" | "F" | string;
  specialty: string;
  license_number: string;
  phone: string;
  national_id: string;
  region: string;
  neighborhood: string;
};

export type DoctorProfileUpdatePayload = {
  phone: string;
  region: string;
  neighborhood: string;
};
