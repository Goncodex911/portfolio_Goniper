// Shared ESLint flat config. Usage in a package: `export { default } from "@portfolio/config/eslint";`
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/.next/**", "**/.expo/**", "**/coverage/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
);
