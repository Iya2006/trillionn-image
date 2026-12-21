import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // references/ : modèles de code copiés tels quels, hors du site (voir references/README.md).
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "references/**"]),
]);

export default eslintConfig;
