import { Lock, Mail, User } from "lucide-react";
import type { AuthFormField } from "./AuthForm";
import type { PatientRegisterPayload } from "../../model/patientAuth.types";

export type PatientRegisterFormValues = PatientRegisterPayload;

const validateEmail = (value: string) => {
  if (!value.trim()) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
  return undefined;
};

const validatePassword = (value: string) => {
  if (!value.trim()) return "Password is required.";
  if (value.length < 8) return "Password must be at least 8 characters long.";
  return undefined;
};

export const patientRegisterConfig = {
  initialValues: {
    username: "",
    email: "",
    password1: "",
    password2: "",
  } satisfies PatientRegisterFormValues,
  submitLabel: "Create account",
  fields: [
    {
      name: "username",
      label: "Full Name",
      type: "text",
      icon: User,
      placeholder: "Ex: Ahmad",
      required: true,
      validate: (value) => (!value.trim() ? "Full name is required." : undefined),
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      icon: Mail,
      placeholder: "name@example.com",
      autoComplete: "email",
      required: true,
      validate: validateEmail,
    },
    {
      name: "password1",
      label: "Password",
      type: "password",
      icon: Lock,
      placeholder: "••••••••",
      autoComplete: "new-password",
      required: true,
      validate: validatePassword,
    },
    {
      name: "password2",
      label: "Confirm Password",
      type: "password",
      icon: Lock,
      placeholder: "••••••••",
      autoComplete: "new-password",
      required: true,
      validate: (value, values) =>
        value !== values.password1 ? "Passwords do not match." : validatePassword(value),
    },
  ] satisfies Array<AuthFormField<PatientRegisterFormValues>>,
};
