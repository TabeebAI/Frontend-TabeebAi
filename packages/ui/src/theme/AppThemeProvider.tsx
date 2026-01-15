"use client";

import type { PaletteMode } from "@mui/material";
import { CssBaseline, ThemeProvider as MuiThemeProvider } from "@mui/material";
import type { ReactNode } from "react";
import { useCallback, useMemo, useState } from "react";

import { ThemeModeContext } from "./ThemeModeContext";
import { createAppTheme } from "./createAppTheme";

type Props = {
  children: ReactNode;
  initialMode?: PaletteMode;
};

export function AppThemeProvider({ children, initialMode = "light" }: Props) {
  const [mode, setMode] = useState<PaletteMode>(initialMode);

  const toggleMode = useCallback(
    () => setMode((current) => (current === "light" ? "dark" : "light")),
    []
  );

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(
    () => ({ mode, setMode, toggleMode }),
    [mode, toggleMode]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
}
