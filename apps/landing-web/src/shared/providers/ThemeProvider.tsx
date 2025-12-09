"use client";

import { ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material";
import type { ReactNode } from "react";
import { customTheme } from "@/shared/styles/theme";

type Props = {
  children: ReactNode;
};

export function ThemeProvider({ children }: Props) {
  return (
    <MuiThemeProvider theme={customTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}

export default ThemeProvider;
