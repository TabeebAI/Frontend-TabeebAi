"use client";

import type { ReactNode } from "react";
import { AppThemeProvider, useThemeMode } from "@repo/ui/theme";

type Props = {
  children: ReactNode;
};

export function ThemeProvider({ children }: Props) {
  return <AppThemeProvider>{children}</AppThemeProvider>;
}

export { useThemeMode };

export default ThemeProvider;
