import React from "react";
import type { LucideIcon } from "lucide-react";

export interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  icon: LucideIcon;
  error?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  icon: Icon,
  error,
  ...inputProps
}) => {
  return (
    <div className="group">
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Icon className="h-5 w-5 text-slate-400 transition-colors group-focus-within:text-teal-600" />
        </div>
        <input
          id={name}
          name={name}
          className={`block w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-10 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 ${
            error ? "border-red-400" : "border-slate-200"
          }`}
          {...inputProps}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default FormField;
