import React, { useMemo, useState } from "react";
import { MapPin, Phone, Save, X } from "lucide-react";
import type { DoctorProfile, DoctorProfileUpdatePayload } from "../model/doctorProfile.types";

type Props = {
  profile: DoctorProfile;
  isEditing: boolean;
  isSaving: boolean;
  onSave: (payload: DoctorProfileUpdatePayload) => Promise<void> | void;
  onCancel: () => void;
};

export default function ProfileDetailsCard({
  profile,
  isEditing,
  isSaving,
  onSave,
  onCancel,
}: Props) {
  const initial = useMemo(
    () => ({
      phone: profile.phone ?? "",
      region: profile.region ?? "",
      neighborhood: profile.neighborhood ?? "",
    }),
    [profile.phone, profile.region, profile.neighborhood]
  );

  const [form, setForm] = useState<DoctorProfileUpdatePayload>(initial);

  React.useEffect(() => {
    if (!isEditing) setForm(initial);
  }, [isEditing, initial]);

  const onChange =
    (k: keyof DoctorProfileUpdatePayload) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  const canSave =
    form.phone.trim() &&
    form.region.trim() &&
    form.neighborhood.trim() &&
    !isSaving;

  return (
    <div className="mt-6 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Profile Details</h2>
          <p className="text-sm text-slate-600">
            {isEditing ? "Update your contact and location info." : "Your editable information."}
          </p>
        </div>

        {isEditing && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>

            <button
              type="button"
              disabled={!canSave}
              onClick={() => onSave(form)}
              className="inline-flex items-center gap-2 rounded-2xl bg-teal-600! px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/70 bg-white/60 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Phone className="h-4 w-4 text-teal-700" /> Phone
          </div>

          {isEditing ? (
            <input
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
              value={form.phone}
              onChange={onChange("phone")}
              placeholder="0999258337"
            />
          ) : (
            <div className="mt-2 text-slate-900">{profile.phone}</div>
          )}
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/60 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <MapPin className="h-4 w-4 text-teal-700" /> Region
          </div>

          {isEditing ? (
            <input
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
              value={form.region}
              onChange={onChange("region")}
              placeholder="DARAA"
            />
          ) : (
            <div className="mt-2 text-slate-900">{profile.region}</div>
          )}
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/60 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <MapPin className="h-4 w-4 text-teal-700" /> Neighborhood
          </div>

          {isEditing ? (
            <input
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
              value={form.neighborhood}
              onChange={onChange("neighborhood")}
              placeholder="sqd"
            />
          ) : (
            <div className="mt-2 text-slate-900">{profile.neighborhood}</div>
          )}
        </div>
      </div>
    </div>
  );
}
