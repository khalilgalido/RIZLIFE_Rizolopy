import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

// Lints the TypeScript app and its tests. The legacy Phaser game (src/*.js, tools/) is left alone:
// it had no linter, and its files are kept exactly as their authors wrote them.
export default tseslint.config(
  {
    ignores: [
      "dist/",
      "node_modules/",
      "reference/",
      "src/*.js",
      "tools/",
      "test-results/",
      "playwright-report/",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: { "react-hooks/rules-of-hooks": "error", "react-hooks/exhaustive-deps": "error" },
  },
);
