import { baseApi } from "@repo/api-client";
import type {
  RawDoctorReview,
  DoctorReview,
} from "../model/doctorReviews.types";

const REVIEWS_ENDPOINT = "/TabebAI/Review/";
const VISIT_QR_ENDPOINT = "/TabebAI/qrcode/visit/copmlete";

const mapReview = (raw: RawDoctorReview): DoctorReview => ({
  id: raw.id,
  doctorName: raw.Doctor_name,
  specialization: raw.Specialization,
});

export async function getDoctorReviews(): Promise<DoctorReview[]> {
  const res = await baseApi.get<RawDoctorReview[]>(REVIEWS_ENDPOINT);
  return res.data.map(mapReview);
}

export async function getDoctorVisitQr(visitId: number): Promise<Blob> {
  const res = await baseApi.get<Blob>(`${VISIT_QR_ENDPOINT}/${visitId}`, {
    responseType: "blob",
  });
  return res.data;
}
