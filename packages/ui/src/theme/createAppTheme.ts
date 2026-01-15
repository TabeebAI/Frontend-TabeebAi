import type { PaletteMode } from "@mui/material";
import type { ThemeOptions } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

import { palette, shape, typography } from "./tokens";
import { getComponentOverrides } from "./overrides";

const backgroundByMode: Record<PaletteMode, ThemeOptions["palette"]> = {
  light: {
    background: { default: "#f9f6f1", paper: "#ffffff" },
    text: { primary: "#231f1a", secondary: "#4c463f" },
  },
  dark: {
    background: { default: "#0f1313", paper: "#161b1b" },
    text: { primary: "#f3efea", secondary: "#b9b2a8" },
  },
};

export const createAppTheme = (mode: PaletteMode = "light") =>
  createTheme({
    palette: { ...palette, ...backgroundByMode[mode], mode },
    shape,
    typography,
    components: getComponentOverrides(mode),
  });

export const appTheme = createAppTheme();
