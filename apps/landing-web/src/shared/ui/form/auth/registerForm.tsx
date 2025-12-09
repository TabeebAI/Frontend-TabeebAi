"use client";

import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import {
  Portrait,
  AlternateEmail,
  Lock,
  HowToReg,
} from "@mui/icons-material";

export type RegisterFormValues = {
  username: string;
  email: string;
  password1: string;
  password2: string;
};

export interface RegisterFormProps {
  disabled?: boolean;
  onSubmit?: (values: RegisterFormValues) => Promise<void> | void;
}

const MAIN_COLOR = "#212121";

export const RegisterForm: React.FC<RegisterFormProps> = ({
  disabled = false,
  onSubmit,
}) => {
  const FIELD_CONFIG: {
    key: keyof RegisterFormValues;
    label: string;
    icon: React.ReactElement;
    type?: string;
  }[] = [
    { key: "username", label: "Full Name", icon: <Portrait /> },
    { key: "email", label: "Email Address", icon: <AlternateEmail /> },
    {
      key: "password1",
      label: "Password",
      icon: <Lock />,
      type: "password",
    },
    {
      key: "password2",
      label: "Confirm Password",
      icon: <HowToReg />,
      type: "password",
    },
  ];

  const [values, setValues] = useState<RegisterFormValues>({
    username: "",
    email: "",
    password1: "",
    password2: "",
  });

  const handleChange =
    (key: keyof RegisterFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [key]: value }));
    };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (disabled) return;

    await onSubmit?.(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Box display="flex" flexDirection="column" gap={3} sx={{ mt: 2 }}>
        {FIELD_CONFIG.map(({ key, label, icon, type = "text" }) => (
          <TextField
            key={key}
            fullWidth
            label={label}
            type={type}
            value={values[key]}
            onChange={handleChange(key)}
            disabled={disabled}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {React.cloneElement(icon)}
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#e0e0e0" },
                "&:hover fieldset": { borderColor: "#bdbdbd" },
                "&.Mui-focused fieldset": { borderColor: MAIN_COLOR },
              },
              "& .MuiInputLabel-root": {
                color: "#616161",
                fontWeight: 500,
                "&.Mui-focused": { color: MAIN_COLOR },
              },
            }}
          />
        ))}

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={disabled}
          sx={{
            py: 1.5,
            fontSize: "1rem",
            textTransform: "none",
            fontWeight: 700,
            backgroundColor: MAIN_COLOR,
            color: "#ffffff",
            borderRadius: 2,
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#424242",
              boxShadow: `0 4px 14px ${MAIN_COLOR}33`,
              transform: "translateY(-1px)",
            },
          }}
        >
          Create Account
        </Button>
      </Box>
    </form>
  );
};

export default RegisterForm;
