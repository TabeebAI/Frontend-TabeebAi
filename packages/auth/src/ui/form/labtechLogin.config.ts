import { BadgeCheck, IdCard, User } from "lucide-react";
import type { AuthFormField } from "./AuthForm";
import type { LabtechLoginPayload } from "../../model/labtechAuth.types";

export type LabtechLoginFormValues = LabtechLoginPayload;

export const LabtechLoginConfig = {
  initialValues: {
    full_name: "",
    national_id: "",
    license_number: "",
  } satisfies LabtechLoginFormValues,
  submitLabel: "Sign in",
  fields: [
    {
      name: "full_name",
      label: "Full Name",
      type: "text",
      icon: User,
      placeholder: "Ex: Al-Khatib Medical Laboratory",
      required: true,
    },
    {
      name: "national_id",
      label: "National ID",
      type: "text",
      icon: IdCard,
      placeholder: "Ex: 12345678955",
      required: true,
      validate: (v: string) => (v.trim().length < 8 ? "National ID looks too short." : undefined),
    },
    {
      name: "license_number",
      label: "License Number",
      type: "text",
      icon: BadgeCheck,
      placeholder: "Ex: 1111",
      required: true,
    },
  ] satisfies Array<AuthFormField<LabtechLoginFormValues>>,
};
