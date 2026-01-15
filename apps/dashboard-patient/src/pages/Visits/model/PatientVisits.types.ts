export interface RawPatientVisit {
  id: number;
  Doctor_name: string;
  expires_at: string | null;
  is_permanent: boolean;
  treatment_name: string;
  created: string;
  recipes: string;
  notes: string;
  Type_of_Test: string | null;
  Test_Request: boolean;
}

export interface PatientVisit {
  id: number;
  doctorName: string;
  expiresAt: string | null;
  isPermanent: boolean;
  treatmentName: string;
  createdAt: string;
  recipes: string;
  notes: string;
  testType: string | null;
  hasTestRequest: boolean;
}

export function mapVisit(raw: RawPatientVisit): PatientVisit {
  return {
    id: raw.id,
    doctorName: raw.Doctor_name,
    expiresAt: raw.expires_at,
    isPermanent: raw.is_permanent,
    treatmentName: raw.treatment_name,
    createdAt: raw.created,
    recipes: raw.recipes,
    notes: raw.notes,
    testType: raw.Type_of_Test,
    hasTestRequest: raw.Test_Request,
  };
}