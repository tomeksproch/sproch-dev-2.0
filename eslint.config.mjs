import eslintPluginAstro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default [
  ...eslintPluginAstro.configs.recommended,
  jsxA11y.flatConfigs.strict,
  eslintConfigPrettier,
];