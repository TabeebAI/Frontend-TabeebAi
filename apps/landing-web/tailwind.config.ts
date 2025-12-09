import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/features/**/*.{ts,tsx}",
    "./src/providers/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(0 0% 100%)",
        foreground: "hsl(222 47% 11%)",

        "muted-foreground": "hsl(215 16% 47%)",

        primary: "hsl(222 89% 55%)",
        "primary-foreground": "hsl(0 0% 100%)",

        dark: {
          background: "hsl(224 40% 8%)",
          foreground: "hsl(213 31% 91%)",
          "muted-foreground": "hsl(215 16% 70%)",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 16px 40px -8px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
