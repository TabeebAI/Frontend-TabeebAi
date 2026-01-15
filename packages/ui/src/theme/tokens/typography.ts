import type { ThemeOptions } from "@mui/material/styles";
import { Pointer } from "lucide-react";

export const typography: NonNullable<ThemeOptions["typography"]> = {
  fontFamily: ["Inter", "Helvetica", "Arial", "sans-serif"].join(","),
  button: { textTransform: "none", fontWeight: 600, cursor: "Pointer" },
};
