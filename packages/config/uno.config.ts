import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWind,
} from "unocss";

const r = (...paths: string[]) => resolve(dirname(fileURLToPath(import.meta.url)), ...paths);

export default defineConfig({
  presets: [
    presetWind(),
    presetAttributify(),
    presetIcons(),
    presetTypography(),
  ],
  safelist: ["animate-blob", "animation-delay-2000", "animation-delay-4000"],
  theme: {
    keyframes: {
      blob: `
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(20px, -10px) scale(1.05); }
        66% { transform: translate(-10px, 20px) scale(0.97); }
        100% { transform: translate(0px, 0px) scale(1); }
      `,
    },
    animation: {
      blob: "blob 12s ease-in-out infinite",
    },
  },
  content: {
    pipeline: {
      include: [
        r("../../apps/**/*.{html,js,ts,jsx,tsx}"),
        r("../../packages/**/*.{html,js,ts,jsx,tsx}"),
      ],
      exclude: ["node_modules", ".git", ".turbo", "dist"],
    },
  },
});
