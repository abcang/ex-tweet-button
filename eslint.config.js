const js = require("@eslint/js");
const tsPlugin = require("@typescript-eslint/eslint-plugin");
const globals = require("globals");
const prettierRecommended = require("eslint-plugin-prettier/recommended");

const typeCheckedConfigs = tsPlugin.configs[
  "flat/recommended-type-checked"
].map((config) => ({
  ...config,
  files: ["**/*.ts"],
  languageOptions: {
    ...config.languageOptions,
    parserOptions: {
      ...config.languageOptions?.parserOptions,
      project: "./tsconfig.json",
      tsconfigRootDir: __dirname,
    },
  },
}));

module.exports = [
  js.configs.recommended,
  {
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        chrome: "readonly",
      },
    },
  },
  ...typeCheckedConfigs,
  prettierRecommended,
];
