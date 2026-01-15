import React from "react";
import { BadgeCheck, IdCard, MapPin, Phone, Stethoscope, User } from "lucide-react";
import type { DoctorProfile } from "../model/doctorProfile.types";

type Props = {
  profile: DoctorProfile;
  onEdit: () => void;
  isEditing: boolean;
};

const genderLabel = (g: string) => (g === "M" ? "Male" : g === "F" ? "Female" : g);

export default function ProfileHeader({ profile, onEdit, isEditing }: Props) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl">
      <div className="absolute inset-0 bg-linear-to-br from-teal-500/10 via-sky-500/10 to-indigo-500/10" />
      <div className="relative p-6 md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-teal-600 to-blue-700 text-white shadow-lg">
              <User className="h-7 w-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                  {profile.full_name}
                </h1>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                  {genderLabel(profile.gender)}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <Stethoscope className="h-4 w-4" />
                  {profile.specialty}
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4" />
                  License: {profile.license_number}
                </span>
                <span className="inline-flex items-center gap-2">
                  <IdCard className="h-4 w-4" />
                  NID: {profile.national_id}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center justify-center rounded-2xl bg-slate-900! px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0"
          >
            {isEditing ? "Close Edit" : "Edit Profile"}
          </button>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-white/70 bg-white/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Phone className="h-4 w-4 text-teal-700" />
              Phone
            </div>
            <div className="mt-1 text-slate-900">{profile.phone}</div>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <MapPin className="h-4 w-4 text-teal-700" />
              Location
            </div>
            <div className="mt-1 text-slate-900">
              {profile.region} · {profile.neighborhood}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
