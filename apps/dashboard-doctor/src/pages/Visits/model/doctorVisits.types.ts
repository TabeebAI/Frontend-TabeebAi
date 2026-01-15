export type DoctorVisit = {
  id: number;
  patient_name: string;
  treatment_name: string;
  created: string;
  Test_Request: boolean;
  Type_of_Test: string | null;
};
