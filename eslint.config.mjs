import { defineConfig, globalIgnores } from "eslint/config";
import jsxA11y from "eslint-plugin-jsx-a11y";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-config-next already registers the jsx-a11y plugin; extend it to the full recommended rule set
  { rules: jsxA11y.flatConfigs.recommended.rules },
  globalIgnores([".next/**", ".velite/**", "public/static/**", "next-env.d.ts"]),
]);
