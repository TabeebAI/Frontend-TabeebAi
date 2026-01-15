import type { Dispatch, SetStateAction } from "react";
import type { PaletteMode } from "@mui/material";

export type ThemeMode = PaletteMode;

export type ThemeModeContextValue = {
  mode: ThemeMode;
  setMode: Dispatch<SetStateAction<ThemeMode>>;
  toggleMode: () => void;
};
