import { baseApi } from "@repo/api-client";
import { PatientTest, RawPatientTest, mapRawToPatientTest } from "../model/patientTests.types";

const TESTS_ENDPOINT = "/TabebAI/Patient/Tests/";
const Labtech_QR_ENDPOINT = "/TabebAI/qrcode/tests";

export async function getPatientTests(): Promise<PatientTest[]> {
  const res = await baseApi.get<RawPatientTest[]>(TESTS_ENDPOINT);
  return res.data.map(mapRawToPatientTest);
}

export async function getPatientTestQr(visitId: number): Promise<Blob> {
  const res = await baseApi.get<Blob>(`${Labtech_QR_ENDPOINT}/${visitId}`, {
    responseType: "blob",
  });
  return res.data;
}