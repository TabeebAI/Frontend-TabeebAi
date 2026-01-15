import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  fetchBpWatch,
  fetchGraphData,
  fetchHeartWatch,
  fetchPrediction,
} from "./patientAnalyticsApi";
import type {
  BpWatchResponse,
  GraphDataResponse,
  HeartWatchResponse,
  PredictResponse,
} from "../model/patientAnalytics.types";

export const analyticsKeys = {
  heart: (patientId: number, device: string) => ["analytics", "heart", patientId, device] as const,
  bp: (patientId: number, device: string) => ["analytics", "bp", patientId, device] as const,
  predict: (patientId: number) => ["analytics", "predict", patientId] as const,
  graph: (patientId: number, date: string) => ["analytics", "graph", patientId, date] as const,
};

export function useHeartWatchQuery(patientId: number, device: string, enabled = true) {
  const shouldFetch = enabled && Number.isFinite(patientId) && patientId > 0 && !!device;
  return useQuery<HeartWatchResponse>({
    queryKey: analyticsKeys.heart(patientId, device),
    queryFn: () => fetchHeartWatch(device, patientId),
    enabled: shouldFetch,
    staleTime: 5_000,
  });
}

export function useBpWatchQuery(patientId: number, device: string, enabled = true) {
  const shouldFetch = enabled && Number.isFinite(patientId) && patientId > 0 && !!device;
  return useQuery<BpWatchResponse>({
    queryKey: analyticsKeys.bp(patientId, device),
    queryFn: () => fetchBpWatch(device, patientId),
    enabled: shouldFetch,
    staleTime: 5_000,
  });
}

export function usePredictionQuery(patientId: number) {
  return useQuery<PredictResponse>({
    queryKey: analyticsKeys.predict(patientId),
    queryFn: () => fetchPrediction(patientId),
    enabled: Number.isFinite(patientId) && patientId > 0,
    staleTime: 10_000,
  });
}

export function useGraphDataQuery(patientId: number, dateYYYYMMDD: string) {
  return useQuery<GraphDataResponse>({
    queryKey: analyticsKeys.graph(patientId, dateYYYYMMDD),
    queryFn: () => fetchGraphData(patientId, dateYYYYMMDD),
    enabled: Number.isFinite(patientId) && patientId > 0 && !!dateYYYYMMDD,
    staleTime: 10_000,
    placeholderData: keepPreviousData,
  });
}
