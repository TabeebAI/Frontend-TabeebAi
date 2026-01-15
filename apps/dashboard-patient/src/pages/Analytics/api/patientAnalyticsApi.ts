import { baseApi } from "@repo/api-client";
import type {
  HeartWatchResponse,
  BpWatchResponse,
  PredictResponse,
  GraphDataResponse,
} from "../model/patientAnalytics.types";

export async function fetchHeartWatch(deviceMac: string, patientId: number) {
  const res = await baseApi.get<HeartWatchResponse>(`/watch/heart/${deviceMac}/`, {
    params: { patient_id: patientId },
  });
  return res.data;
}

export async function fetchBpWatch(deviceMac: string, patientId: number) {
  const res = await baseApi.get<BpWatchResponse>(`/watch/BP/${deviceMac}/`, {
    params: { patient_id: patientId },
  });
  return res.data;
}

export async function fetchPrediction(patientId: number) {
  const res = await baseApi.post<PredictResponse>(`/predict/`, undefined, {
    params: { patient_id: patientId },
  });
  return res.data;
}

export async function fetchGraphData(patientId: number, dateYYYYMMDD: string) {
  const res = await baseApi.get<GraphDataResponse>(`/graph-data/`, {
    params: { patient_id: patientId, date: dateYYYYMMDD },
  });
  return res.data;
}
