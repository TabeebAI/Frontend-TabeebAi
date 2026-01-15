import React, { useState } from "react";
import { useCreateLabtech } from "@hooks/api/admin/useCreateLabtech";
import type { CreateLabtechPayload } from "@services/adminApiService/adminCreate.api";

type FieldErrors = Partial<Record<keyof CreateLabtechPayload, string>>;

const initialValues: CreateLabtechPayload = {
  full_name: "",
  gender: "M",
  license_number: "",
  phone: "",
  national_id: "",
  region: "",
  lab_name: "",
};

const TextField = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  name: keyof CreateLabtechPayload;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) => (
  <div className="space-y-1">
    <label className="text-sm font-semibold text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`mt-1 w-full rounded-2xl border bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 ${
          error ? "border-rose-300" : "border-slate-200"
        }`}
      />
    </label>
    {error && <p className="text-xs text-rose-600">{error}</p>}
  </div>
);

const SelectField = ({
  label,
  name,
  value,
  onChange,
  error,
  options,
}: {
  label: string;
  name: keyof CreateLabtechPayload;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: string;
  options: Array<{ value: string; label: string }>;
}) => (
  <div className="space-y-1">
    <label className="text-sm font-semibold text-slate-700">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`mt-1 w-full rounded-2xl border bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 ${
          error ? "border-rose-300" : "border-slate-200"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
    {error && <p className="text-xs text-rose-600">{error}</p>}
  </div>
);

const CreateLabtechPage: React.FC = () => {
  const createLabtechMutation = useCreateLabtech();
  const [values, setValues] = useState<CreateLabtechPayload>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});

  const updateValue =
    (field: keyof CreateLabtechPayload) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const updateSelect =
    (field: keyof CreateLabtechPayload) => (event: React.ChangeEvent<HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value as "M" | "F" }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = () => {
    const next: FieldErrors = {};
    if (!values.full_name.trim()) next.full_name = "Full name is required.";
    if (!values.gender) next.gender = "Gender is required.";
    if (!values.license_number.trim()) next.license_number = "License number is required.";
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    if (!values.national_id.trim()) next.national_id = "National ID is required.";
    if (!values.region.trim()) next.region = "Region is required.";
    if (!values.lab_name.trim()) next.lab_name = "Lab name is required.";
    if (values.phone && !/^[0-9+\\-\\s]{7,}$/.test(values.phone)) {
      next.phone = "Enter a valid phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      await createLabtechMutation.mutateAsync(values);
      setValues(initialValues);
      setErrors({});
    } catch {
      // handled by the mutation
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50 p-6 shadow-sm">
        <div className="absolute -right-20 -top-16 h-48 w-48 rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="relative space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            Labtech Onboarding
          </span>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Create a lab technician profile
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Register the lab technician with verified lab credentials and contact details to
            activate access to diagnostic workflows.
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1.25fr]">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Operational checks</h2>
            <p className="mt-2 text-sm text-slate-600">
              Verify the lab details and ensure contact points are up to date.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Lab name aligns with internal registry.
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Phone number is active for notifications.
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Region coverage assigned to the correct lab.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Submission data
            </h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Endpoint</span>
                <span className="font-medium">/TabebAI/CreateLaptech/</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Method</span>
                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                  POST
                </span>
              </div>
            </div>
          </div>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <TextField
              label="Full name"
              name="full_name"
              value={values.full_name}
              onChange={updateValue("full_name")}
              placeholder="mcd"
              error={errors.full_name}
            />
            <SelectField
              label="Gender"
              name="gender"
              value={values.gender}
              onChange={updateSelect("gender")}
              error={errors.gender}
              options={[
                { value: "M", label: "Male" },
                { value: "F", label: "Female" },
              ]}
            />
            <TextField
              label="License number"
              name="license_number"
              value={values.license_number}
              onChange={updateValue("license_number")}
              placeholder="2982"
              error={errors.license_number}
            />
            <TextField
              label="Phone"
              name="phone"
              value={values.phone}
              onChange={updateValue("phone")}
              placeholder="0992583371"
              error={errors.phone}
            />
            <TextField
              label="National ID"
              name="national_id"
              value={values.national_id}
              onChange={updateValue("national_id")}
              placeholder="12345678960"
              error={errors.national_id}
            />
            <TextField
              label="Region"
              name="region"
              value={values.region}
              onChange={updateValue("region")}
              placeholder="DARAA"
              error={errors.region}
            />
            <TextField
              label="Lab name"
              name="lab_name"
              value={values.lab_name}
              onChange={updateValue("lab_name")}
              placeholder="YPU"
              error={errors.lab_name}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              All fields are required. Confirm lab ownership before submitting.
            </p>
            <button
              type="submit"
              disabled={createLabtechMutation.isPending}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:from-indigo-600 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {createLabtechMutation.isPending ? "Creating..." : "Create labtech"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLabtechPage;
