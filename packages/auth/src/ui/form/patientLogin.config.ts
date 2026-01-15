import { Lock, Mail, User } from "lucide-react";
import type { AuthFormField } from "./AuthForm";
import type { PatientLoginPayload } from "../../model/patientAuth.types";

export type PatientLoginFormValues = PatientLoginPayload;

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

export const patientLoginConfig = {
  initialValues: {
    username: "",
    email: "",
    password: "",
  } satisfies PatientLoginFormValues,
  submitLabel: "Sign in",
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
      name: "password",
      label: "Password",
      type: "password",
      icon: Lock,
      placeholder: "••••••••",
      autoComplete: "current-password",
      required: true,
      validate: validatePassword,
    },
  ] satisfies Array<AuthFormField<PatientLoginFormValues>>,
};
