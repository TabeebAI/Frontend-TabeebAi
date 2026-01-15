import React, { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { FormField } from "@repo/ui/form";

export type AuthFormField<T> = {
  name: keyof T & string;
  label: string;
  type: React.InputHTMLAttributes<HTMLInputElement>["type"];
  placeholder?: string;
  autoComplete?: string;
  icon: LucideIcon;
  required?: boolean;
  validate?: (value: string, values: T) => string | undefined;
};

export type AuthFormProps<T> = {
  fields: Array<AuthFormField<T>>;
  initialValues: T;
  submitLabel: string;
  isSubmitting?: boolean;
  onSubmit: (values: T) => Promise<void> | void;
  footerSlot?: React.ReactNode;
};

export function AuthForm<T extends Record<string, any>>({
  fields,
  initialValues,
  submitLabel,
  isSubmitting = false,
  onSubmit,
  footerSlot,
}: AuthFormProps<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const handleChange =
    (name: keyof T) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value;
      setValues((p) => ({ ...p, [name]: v }));
      setErrors((p) => ({ ...p, [name]: undefined }));
    };

  const validateAll = () => {
    const next: Partial<Record<keyof T, string>> = {};
    for (const f of fields) {
      const v = String(values[f.name] ?? "");
      if (f.required && !v.trim()) next[f.name as keyof T] = `${f.label} is required.`;
      const custom = f.validate?.(v, values);
      if (custom) next[f.name as keyof T] = custom;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const canSubmit = useMemo(() => !isSubmitting, [isSubmitting]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    if (!validateAll()) return;
    await onSubmit(values);
  };

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      {fields.map((f) => (
        <FormField
          key={f.name}
          label={f.label}
          name={f.name}
          type={f.type}
          icon={f.icon}
          placeholder={f.placeholder}
          autoComplete={f.autoComplete}
          required={f.required}
          value={values[f.name]}
          onChange={handleChange(f.name as keyof T)}
          error={errors[f.name as keyof T]}
        />
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-teal-600! hover:bg-teal-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-teal-500/30 transition-all duration-200 flex items-center justify-center"
      >
        {isSubmitting ? "Please wait..." : submitLabel}
      </button>

      {footerSlot}
    </form>
  );
}
