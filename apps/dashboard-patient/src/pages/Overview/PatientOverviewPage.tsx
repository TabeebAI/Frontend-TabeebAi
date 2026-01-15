import React, { useEffect, useMemo, useState } from "react";
import {
  usePatientProfileQuery,
  usePatientQrCodeQuery,
  useUpdatePatientProfileMutation,
} from "./api/usePatientOverview";

import Loader from "@components/ui/Loader";
import ErrorState from "@components/ui/ErrorState";
import PatientSectionHeader from "@shared/ui/sections/PatientSectionHeader";

import type { UpdatePatientProfilePayload } from "./api/patientOverviewApi";

const EMPTY_PROFILE: UpdatePatientProfilePayload = {
  username: "",
  last_name: "",
  first_name: "",
  mothers_name: "",
  fathers_name: "",
  blood_type: null,
  birth_date: null,
  weight: "",
  height: "",
  phone: "",
  gender: "",
  photo: null,
  email: "",
};

const PatientOverviewPage: React.FC = () => {
  const {
    data: profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = usePatientProfileQuery();

  const {
    data: qrBlob,
    isLoading: isQrLoading,
    isError: isQrError,
  } = usePatientQrCodeQuery();

  const [formValues, setFormValues] =
    useState<UpdatePatientProfilePayload>(EMPTY_PROFILE);

  useEffect(() => {
    if (!profile) return;

    setFormValues({
      username: profile.username ?? "",
      last_name: profile.last_name ?? "",
      first_name: profile.first_name ?? "",
      mothers_name: profile.mothers_name ?? "",
      fathers_name: profile.fathers_name ?? "",
      blood_type: profile.blood_type ?? null,
      birth_date: profile.birth_date ?? null,
      weight: profile.weight ?? "",
      height: profile.height ?? "",
      phone: profile.phone ?? "",
      gender: profile.gender ?? "",
      photo: profile.photo ?? null,
      email: profile.email ?? "",
    });
  }, [profile]);

  const qrCodeUrl = useMemo(() => {
    if (!qrBlob) return null;
    return URL.createObjectURL(qrBlob);
  }, [qrBlob]);

  useEffect(() => {
    return () => {
      if (qrCodeUrl) URL.revokeObjectURL(qrCodeUrl);
    };
  }, [qrCodeUrl]);

  const updateMutation = useUpdatePatientProfileMutation();

  const handleChange =
    (field: keyof UpdatePatientProfilePayload) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setFormValues((prev) => ({
        ...prev,
        [field]:
          value === "" && (field === "birth_date" || field === "blood_type")
            ? null
            : value,
      }));
    };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!profile || updateMutation.isPending) return;

    updateMutation.mutate(formValues);
  };

  if (isProfileLoading || isQrLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isProfileError || isQrError || !profile) {
    return (
      <div className="flex h-full items-center justify-center">
        <ErrorState message="Unable to load your overview at the moment." />
      </div>
    );
  }

  const headerRightSlot = (
    <>
      <div className="flex flex-col text-right text-xs md:text-sm">
        <span className="font-medium">Blood type</span>
        <span className="text-teal-100">
          {profile.blood_type || "Not set"}
        </span>
      </div>
      <div className="flex flex-col text-right text-xs md:text-sm">
        <span className="font-medium">Phone</span>
        <span className="text-teal-100">
          {profile.phone || "Not set"}
        </span>
      </div>
    </>
  );

  return (
    <div className="flex flex-col gap-6 px-4">
      <PatientSectionHeader
        eyebrow="Patient overview"
        title={`Welcome back, ${
          formValues.first_name || formValues.username || "patient"
        }`}
        description="Scan, share, and keep your medical profile up to date in one place."
        rightSlot={headerRightSlot}
      />

      {/* profile card + QR code */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        {/* Profile summary card */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-100">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.username}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-slate-500">
                  {profile.first_name?.[0]?.toUpperCase() ??
                    profile.username?.[0]?.toUpperCase() ??
                    "P"}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {profile.first_name} {profile.last_name}
              </h2>
              <p className="text-sm text-slate-500">{profile.email}</p>
              <p className="text-xs text-slate-400">
                {profile.gender || "Gender not set"}
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-xs text-slate-500">Weight</p>
              <p className="text-sm font-semibold text-slate-800">
                {profile.weight ? `${profile.weight} kg` : "—"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-xs text-slate-500">Height</p>
              <p className="text-sm font-semibold text-slate-800">
                {profile.height ? `${profile.height} cm` : "—"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3 py-2">
              <p className="text-xs text-slate-500">Birth date</p>
              <p className="text-sm font-semibold text-slate-800">
                {profile.birth_date || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* QR code card */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-2 text-base font-semibold text-slate-900">
            Your medical QR code
          </h3>
          <p className="mb-4 text-xs text-slate-500">
            Save or share this QR code to quickly give doctors secure access to
            your profile.
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex h-48 w-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-3">
              {qrCodeUrl ? (
                <img
                  src={qrCodeUrl}
                  alt="Patient QR code"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-xs text-slate-400">
                  QR not available
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                if (!qrCodeUrl) return;
                const link = document.createElement("a");
                link.href = qrCodeUrl;
                link.download = "medical-qr-code.png";
                link.click();
              }}
              className="rounded-full border border-teal-600 px-4 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white"
              disabled={!qrCodeUrl}
            >
              Download QR code
            </button>
          </div>
        </div>
      </section>

      {/* Editable profile form */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="mb-1 text-base font-semibold text-slate-900">Personal information</h3>
        <p className="mb-5 text-xs text-slate-500">
          Keep your information up to date so doctors always see the latest details.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="First name"
              name="first_name"
              value={formValues.first_name ?? ''}
              onChange={handleChange('first_name')}
            />
            <InputField
              label="Last name"
              name="last_name"
              value={formValues.last_name ?? ''}
              onChange={handleChange('last_name')}
            />
            <InputField
              label="Father's name"
              name="fathers_name"
              value={formValues.fathers_name ?? ''}
              onChange={handleChange('fathers_name')}
            />
            <InputField
              label="Mother's name"
              name="mothers_name"
              value={formValues.mothers_name ?? ''}
              onChange={handleChange('mothers_name')}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="Username"
              name="username"
              value={formValues.username ?? ''}
              onChange={handleChange('username')}
            />
            <InputField
              label="Email"
              type="email"
              name="email"
              value={formValues.email ?? ''}
              onChange={handleChange('email')}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InputField
              label="Phone"
              name="phone"
              value={formValues.phone ?? ''}
              onChange={handleChange('phone')}
            />

            <InputField
              label="Birth date"
              type="date"
              name="birth_date"
              value={formValues.birth_date ?? ''}
              onChange={handleChange('birth_date')}
            />

            <div className="flex flex-col gap-1 text-sm">
              <label className="text-xs font-medium text-slate-600">Gender</label>
              <select
                name="gender"
                value={formValues.gender ?? ''}
                onChange={handleChange('gender')}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InputField
              label="Blood type"
              name="blood_type"
              value={formValues.blood_type ?? ''}
              onChange={handleChange('blood_type')}
            />
            <InputField
              label="Weight (kg)"
              name="weight"
              value={formValues.weight ?? ''}
              onChange={handleChange('weight')}
            />
            <InputField
              label="Height (cm)"
              name="height"
              value={formValues.height ?? ''}
              onChange={handleChange('height')}
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-500/30 transition bg-teal-700! disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updateMutation.isPending ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

type InputFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
};

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, type = 'text' }) => (
  <div className="flex flex-col gap-1 text-sm">
    <label htmlFor={name} className="text-xs font-medium text-slate-600">
      {label}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20"
    />
  </div>
);

export default PatientOverviewPage;
