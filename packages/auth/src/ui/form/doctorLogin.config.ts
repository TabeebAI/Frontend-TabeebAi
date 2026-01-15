import { BadgeCheck, IdCard, User } from "lucide-react";
import type { AuthFormField } from "./AuthForm";
import type { DoctorLoginPayload } from "../../model/doctorAuth.types";

export type DoctorLoginFormValues = DoctorLoginPayload;

export const doctorLoginConfig = {
  initialValues: {
    full_name: "",
    national_id: "",
    license_number: "",
  } satisfies DoctorLoginFormValues,
  submitLabel: "Sign in",
  fields: [
    {
      name: "full_name",
      label: "Full Name",
      type: "text",
      icon: User,
      placeholder: "Ex: Anwar",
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
  ] satisfies Array<AuthFormField<DoctorLoginFormValues>>,
};
