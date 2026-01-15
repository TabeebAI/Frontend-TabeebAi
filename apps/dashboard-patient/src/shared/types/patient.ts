export interface PatientProfile {
  id: number;
  username: string;
  last_name: string;
  first_name: string;
  mothers_name: string;
  fathers_name: string;
  blood_type: string | null;
  birth_date: string | null;
  weight: string;
  height: string;
  phone: string;
  gender: string;
  photo: string | null;
  email: string;
}

export type UpdatePatientProfilePayload = Omit<PatientProfile, "id">;
