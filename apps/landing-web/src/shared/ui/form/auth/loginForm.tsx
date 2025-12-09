"use client";

import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import { Badge, Email, Lock } from "@mui/icons-material";

export type LoginFormValues = {
  username: string;
  email: string;
  password: string;
};

export interface LoginFormProps {
  disabled?: boolean;
  onSubmit?: (values: LoginFormValues) => Promise<void> | void;
  onForgotPassword?: () => void;
}

const MAIN_COLOR = "#212121";

export const LoginForm: React.FC<LoginFormProps> = ({
  disabled = false,
  onSubmit,
  onForgotPassword,
}) => {
  const [values, setValues] = useState<LoginFormValues>({
    username: "",
    email: "",
    password: "",
  });

  const handleChange =
    (key: keyof LoginFormValues) =>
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
      <Box display="flex" flexDirection="column" gap={2} sx={{ my: 1 }}>
        <TextField
          fullWidth
          label="Full Name"
          value={values.username}
          onChange={handleChange("username")}
          disabled={disabled}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Badge sx={{ color: MAIN_COLOR }} />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Email Address"
          type="email"
          value={values.email}
          onChange={handleChange("email")}
          disabled={disabled}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Email sx={{ color: MAIN_COLOR }} />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          value={values.password}
          onChange={handleChange("password")}
          disabled={disabled}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Lock sx={{ color: MAIN_COLOR }} />
              </InputAdornment>
            ),
          }}
        />

        <Box textAlign="right">
          <Button
            size="small"
            type="button"
            onClick={onForgotPassword}
            disabled={disabled}
            sx={{
              textTransform: "none",
              color: MAIN_COLOR,
              "&:hover": {
                backgroundColor: "transparent",
                textDecoration: "underline",
              },
            }}
          >
            Forgot Password?
          </Button>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={disabled}
          sx={{
            mt: 1,
            py: 1.2,
            fontSize: "1rem",
            textTransform: "none",
            fontWeight: 700,
            backgroundColor: MAIN_COLOR,
            color: "#fff",
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "#424242",
              transform: "translateY(-1px)",
            },
          }}
        >
          Sign In
        </Button>
      </Box>
    </form>
  );
};

export default LoginForm;
