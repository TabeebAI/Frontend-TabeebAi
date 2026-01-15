import { setAuthToken, setCsrfToken } from "@repo/api-client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  LabtechAuthResponse,
  DoctorAuthResponse,
  PatientAuthResponse,
} from "../model";

export type AuthRole = "patient" | "doctor" | "Labtech";

type DoctorSession = Omit<DoctorAuthResponse, "role">;
type PatientSession = Omit<PatientAuthResponse, "role">;
type LabtechSession = Omit<LabtechAuthResponse, "role">;

type AuthState = {
  token: string | null;
  role: AuthRole | null;
  patientSession: PatientSession | null;
  doctorSession: DoctorSession | null;
  LabtechSession: LabtechSession | null;
  setPatientSession: (payload: PatientAuthResponse) => void;
  setDoctorSession: (payload: DoctorAuthResponse) => void;
  setLabtechSession: (payload: LabtechAuthResponse) => void;
  clear: () => void;
};

const STORAGE_KEY = "tabeeb-auth-session";

export const useAuthSession = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      patientSession: null,
      doctorSession: null,
      LabtechSession: null,
      setPatientSession: (payload) => {
        const accessToken =
          payload.access ?? payload.token ?? payload.sessionid ?? null;
        setAuthToken(accessToken);
        setCsrfToken(payload.csrftoken ?? null);
        set({
          token: accessToken,
          role: "patient",
          patientSession: {
            user: payload.user,
            user_id: payload.user_id,
            access: payload.access,
            refresh: payload.refresh,
            token: payload.token,
            sessionid: payload.sessionid,
            csrftoken: payload.csrftoken,
          },
          doctorSession: null,
        });
      },
      setDoctorSession: (payload) => {
        setAuthToken(payload.access);
        setCsrfToken(payload.csrftoken ?? null);
        set({
          token: payload.access,
          role: "doctor",
          doctorSession: {
            user_id: payload.user_id,
            access: payload.access,
            refresh: payload.refresh,
            token: payload.token,
            sessionid: payload.sessionid,
            csrftoken: payload.csrftoken,
          },
        });
      },
      setLabtechSession: (payload) => {
        setAuthToken(payload.access);
        setCsrfToken(payload.csrftoken ?? null);

        set({
          token: payload.access,
          role: "Labtech",
          LabtechSession: {
            user_id: payload.user_id,
            access: payload.access,
            refresh: payload.refresh,
            token: payload.token,
            sessionid: payload.sessionid,
            csrftoken: payload.csrftoken,
          },
          doctorSession: null,
          patientSession: null,
        });
      },
      clear: () => {
        setAuthToken(null);
        setCsrfToken(null);
        set({
          token: null,
          role: null,
          patientSession: null,
          doctorSession: null,
        });
      },
    }),
    {
      name: STORAGE_KEY,
      onRehydrateStorage: () => (state) => {
        if (state?.role === "patient") {
          const accessToken =
            state?.patientSession?.access ??
            state?.patientSession?.token ??
            state?.patientSession?.sessionid ??
            state?.token ??
            null;
          setAuthToken(accessToken);
          setCsrfToken(state?.patientSession?.csrftoken ?? null);
        } else if (state?.role === "doctor") {
          const accessToken =
            state?.doctorSession?.access ??
            state?.doctorSession?.token ??
            state?.doctorSession?.sessionid ??
            state?.token ??
            null;
          setAuthToken(accessToken);
          setCsrfToken(state?.doctorSession?.csrftoken ?? null);
        } else if (state?.role === "Labtech") {
          const accessToken =
            state?.LabtechSession?.access ??
            state?.LabtechSession?.token ??
            state?.LabtechSession?.sessionid ??
            state?.token ??
            null;
          setAuthToken(accessToken);
          setCsrfToken(state?.LabtechSession?.csrftoken ?? null);
        } else {
          setAuthToken(null);
          setCsrfToken(null);
        }
      },
      partialize: (state) => ({
        token: state.token,
        role: state.role,
        patientSession: state.patientSession,
        doctorSession: state.doctorSession,
        LabtechSession: state.LabtechSession,
      }),
    }
  )
);
