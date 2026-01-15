import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useCreateDoctor } from "@hooks/api/admin/useCreateDoctor";
import type { CreateDoctorPayload } from "@services/adminApiService/adminCreate.api";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

type FieldErrors = Partial<Record<keyof CreateDoctorPayload, string>>;

const initialValues: CreateDoctorPayload = {
  full_name: "",
  gender: "M",
  specialty: "",
  license_number: "",
  phone: "",
  national_id: "",
  region: "",
  neighborhood: "",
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
  name: keyof CreateDoctorPayload;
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
        className={`mt-1 w-full rounded-2xl border bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 ${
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
  name: keyof CreateDoctorPayload;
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
        className={`mt-1 w-full rounded-2xl border bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 ${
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

const CreateDoctorDialog: React.FC<Props> = ({ open, onClose, onCreated }) => {
  const createDoctorMutation = useCreateDoctor();
  const [values, setValues] = useState<CreateDoctorPayload>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!open) {
      setValues(initialValues);
      setErrors({});
    }
  }, [open]);

  const updateValue =
    (field: keyof CreateDoctorPayload) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const updateSelect =
    (field: keyof CreateDoctorPayload) =>
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value as "M" | "F" }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = () => {
    const next: FieldErrors = {};
    if (!values.full_name.trim()) next.full_name = "Full name is required.";
    if (!values.gender) next.gender = "Gender is required.";
    if (!values.specialty.trim()) next.specialty = "Specialty is required.";
    if (!values.license_number.trim()) next.license_number = "License number is required.";
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    if (!values.national_id.trim()) next.national_id = "National ID is required.";
    if (!values.region.trim()) next.region = "Region is required.";
    if (!values.neighborhood.trim()) next.neighborhood = "Neighborhood is required.";
    if (values.phone && !/^[0-9+\\-\\s]{7,}$/.test(values.phone)) {
      next.phone = "Enter a valid phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      await createDoctorMutation.mutateAsync(values);
      setValues(initialValues);
      setErrors({});
      onCreated?.();
      onClose();
    } catch {
      // handled by the mutation
    }
  };

  const handleClose = () => {
    if (!createDoctorMutation.isPending) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
        },
      }}
    >
      <DialogTitle
        sx={{
          position: "relative",
          pb: 2,
          background:
            "radial-gradient(900px 260px at 12% 0%, rgba(16, 185, 129, 0.18), transparent 55%), radial-gradient(900px 260px at 88% 20%, rgba(56, 189, 248, 0.18), transparent 55%)",
        }}
      >
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
            New Doctor
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Add a doctor profile
          </h2>
          <p className="text-sm text-slate-600">
            Capture verified license details and coverage information.
          </p>
        </div>
        <IconButton
          onClick={handleClose}
          disabled={createDoctorMutation.isPending}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            borderRadius: 2,
            bgcolor: "rgba(255,255,255,0.7)",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <form
          id="create-doctor-form"
          onSubmit={handleSubmit}
          className="grid gap-5 md:grid-cols-2"
        >
          <TextField
            label="Full name"
            name="full_name"
            value={values.full_name}
            onChange={updateValue("full_name")}
            placeholder="Dr. Anwar Ahmed"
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
            label="Specialty"
            name="specialty"
            value={values.specialty}
            onChange={updateValue("specialty")}
            placeholder="Cardiology"
            error={errors.specialty}
          />
          <TextField
            label="License number"
            name="license_number"
            value={values.license_number}
            onChange={updateValue("license_number")}
            placeholder="1111"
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
            placeholder="12345678955"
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
            label="Neighborhood"
            name="neighborhood"
            value={values.neighborhood}
            onChange={updateValue("neighborhood")}
            placeholder="DARAA"
            error={errors.neighborhood}
          />
        </form>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <button
          type="button"
          onClick={handleClose}
          disabled={createDoctorMutation.isPending}
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          form="create-doctor-form"
          disabled={createDoctorMutation.isPending}
          className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:from-emerald-600 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {createDoctorMutation.isPending ? "Creating..." : "Create doctor"}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateDoctorDialog;
