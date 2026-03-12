import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export const createBaseConfig = (extraConfig = []) =>
  tseslint.config(
    js.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    {
      files: ["**/*.{ts,tsx,mts,cts}"],
      languageOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        parserOptions: {
          projectService: true,
          tsconfigRootDir: process.cwd()
        },
        globals: {
          ...globals.node
        }
      },
      rules: {
        "@typescript-eslint/consistent-type-definitions": ["error", "type"],
        "@typescript-eslint/no-confusing-void-expression": "off"
      }
    },
    {
      files: ["apps/mobile/**/*.{ts,tsx}"],
      languageOptions: {
        globals: {
          ...globals.browser
        }
      }
    },
    {
      ignores: ["**/dist/**", "**/coverage/**"]
    },
    ...extraConfig
  );
