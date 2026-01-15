import type { PaletteMode } from "@mui/material";
import type { ThemeOptions } from "@mui/material/styles";
import { shape } from "./tokens";

export const getComponentOverrides = (mode: PaletteMode): ThemeOptions["components"] => ({
  MuiButton: {
    styleOverrides: {
      root: {
        fontWeight: 600,
        textTransform: "none",
        borderRadius: shape.borderRadius,
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: { backgroundImage: "none" },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: shape.borderRadius,
        boxShadow:
          mode === "light"
            ? "0 20px 50px rgba(28, 35, 43, 0.12)"
            : "0 20px 50px rgba(0, 0, 0, 0.4)",
      },
    },
  },
});
