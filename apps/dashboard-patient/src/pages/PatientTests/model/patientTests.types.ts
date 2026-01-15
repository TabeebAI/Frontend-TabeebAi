export interface RawPatientTest {
  id: number;
  Doctor_name: string;
  Type_of_Test: string;
}

export interface PatientTest {
  id: number;
  doctorName: string;
  testType: string;
}

export const mapRawToPatientTest = (raw: RawPatientTest): PatientTest => ({
  id: raw.id,
  doctorName: raw.Doctor_name,
  testType: raw.Type_of_Test,
});
