"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { LoginForm, type LoginFormValues } from "@/shared/ui/form/auth";
import { RegisterForm, type RegisterFormValues } from "@/shared/ui/form/auth";

export type AuthMode = "login" | "register";

export interface AuthDialogProps {
  open: boolean;
  mode: AuthMode;
  onClose: () => void;

  onModeChange?: (mode: AuthMode) => void;

  onLoginSubmit?: (values: LoginFormValues) => Promise<void> | void;
  onRegisterSubmit?: (values: RegisterFormValues) => Promise<void> | void;

  isSubmitting?: boolean;
}

const TITLE_BY_MODE: Record<AuthMode, string> = {
  login: "Sign in to your system",
  register: "Register to your system",
};

export const AuthDialog: React.FC<AuthDialogProps> = ({
  open,
  mode,
  onClose,
  onModeChange,
  onLoginSubmit,
  onRegisterSubmit,
  isSubmitting = false,
}) => {
  const title = TITLE_BY_MODE[mode];

  const handleSwitchMode = () => {
    if (!onModeChange) return;
    onModeChange(mode === "login" ? "register" : "login");
  };

  const isLogin = mode === "login";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          px: { xs: 2.5, sm: 4 },
          py: { xs: 3, sm: 4 },
          backgroundColor: "#ffffff",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.08)",
        },
      }}
    >
      <DialogTitle sx={{ p: 0, mb: 2 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#212121", letterSpacing: 0.3 }}
          >
            {title}
          </Typography>
          <Box flexGrow={1} />
          <IconButton
            onClick={onClose}
            size="large"
            sx={{ color: "#757575", "&:hover": { color: "#1d6d62" } }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        {isLogin ? (
          <>
            <LoginForm
              disabled={isSubmitting}
              onSubmit={onLoginSubmit}
            />
            <Box mt={3} textAlign="center">
              <Typography variant="body2" sx={{ color: "#757575" }}>
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={handleSwitchMode}
                  className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-[#1d6d62] hover:text-[#145246] hover:underline"
                >
                  Register
                </button>
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <RegisterForm
              disabled={isSubmitting}
              onSubmit={onRegisterSubmit}
            />
            <Box mt={3} textAlign="center">
              <Typography variant="body2" sx={{ color: "#757575" }}>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={handleSwitchMode}
                  className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-[#1d6d62] hover:text-[#145246] hover:underline"
                >
                  Sign In
                </button>
              </Typography>
            </Box>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
