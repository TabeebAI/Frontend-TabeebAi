import { defineConfig } from "eslint/config";
import { config as nextBase } from "../../packages/eslint-config/next";

import pluginImport from "eslint-plugin-import";
import pluginUnusedImports from "eslint-plugin-unused-imports";
import pluginTailwind from "eslint-plugin-tailwindcss";

import tseslint from "typescript-eslint";

export default defineConfig([
  ...nextBase,

  {
    files: ["**/*.{ts,tsx}"],

    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    },

    plugins: {
      import: pluginImport,
      "unused-imports": pluginUnusedImports,
      tailwindcss: pluginTailwind
    },

    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", disallowTypeAnnotations: false }
      ],
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/require-await": "warn",

      // تنظيم الـ imports
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "object",
            "type"
          ],
          pathGroups: [
            {
              pattern: "@/**",
              group: "internal",
              position: "after"
            }
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true }
        }
      ],
      "import/newline-after-import": "error",
      "import/no-duplicates": "error",
      "import/no-cycle": ["warn", { maxDepth: 3 }],

      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_"
        }
      ],

      // Tailwind
      "tailwindcss/classnames-order": "warn",
      "tailwindcss/no-custom-classname": "off",

      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      eqeqeq: ["error", "smart"],
      curly: ["error", "all"]
    }
  },

  {
    files: [
      "*.config.{js,cjs,mjs,ts}",
      "next.config.{js,cjs,mjs,ts}",
      "tailwind.config.{js,cjs,mjs,ts}",
      "postcss.config.{js,cjs,mjs,ts}",
      "commitlint.config.{js,cjs,mjs,ts}",
      "eslint.config.{js,cjs,mjs,ts}"
    ],
    languageOptions: {
      sourceType: "module"
    },
    rules: {
      "@typescript-eslint/no-var-requires": "off",
      "import/no-anonymous-default-export": "off"
    }
  }
]);
