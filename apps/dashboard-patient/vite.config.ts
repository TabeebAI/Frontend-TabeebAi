import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import UnoCSS from "unocss/vite";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@repo/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@repo/api-client": path.resolve(__dirname, "../../packages/api-client/src"),
    },
  },
  plugins: [
    react(),
    tsconfigPaths(),
    UnoCSS({
      configFile: "../../packages/config/uno.config.ts",
    }),
  ],
  server: { host: true, port: 5173, open: true },
});
