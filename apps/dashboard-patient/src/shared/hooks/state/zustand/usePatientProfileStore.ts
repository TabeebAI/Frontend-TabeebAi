import { create } from "zustand";
import type { PatientProfile } from "@shared/types/patient";

type Identity = Pick<
  PatientProfile,
  "username" | "email" | "first_name" | "last_name" | "photo"
>;

type PatientProfileState = {
  profile: Identity | null;
  setProfile: (profile: PatientProfile | null) => void;
  clear: () => void;
};

const toIdentity = (profile: PatientProfile | null): Identity | null => {
  if (!profile) return null;
  const { username, email, first_name, last_name, photo } = profile;
  return { username, email, first_name, last_name, photo };
};

export const usePatientProfileStore = create<PatientProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile: toIdentity(profile) }),
  clear: () => set({ profile: null }),
}));
