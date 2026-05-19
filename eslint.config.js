// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");
const importEslintRules = require('./eslint-rules/imports');
const typescriptEslintRules = require("./eslint-rules/typescript");
const restrictedSyntaxRules = require("./eslint-rules/restricted-syntax");
const reactCompiler = require('eslint-plugin-react-compiler');

module.exports = defineConfig([
  expoConfig,
  reactCompiler.configs.recommended,
  eslintPluginPrettierRecommended,
  importEslintRules.typescript,
  importEslintRules.javascript,
  importEslintRules.navigation,
  importEslintRules.api,
  importEslintRules.appRouter,
  importEslintRules.excluded,
  typescriptEslintRules.recommended,
  typescriptEslintRules.additional,
  typescriptEslintRules.api,
  restrictedSyntaxRules.typescript,
  importEslintRules.keyboardAvoidingComponent,
  importEslintRules.scrollComponents,
  {
    files: ["**/*.{js,ts,jsx,tsx}"],
    rules: {
      "max-lines": ["warn", { max: 250, }],
      "max-params": "error",
      "eqeqeq": ['error', 'always'],
      "no-nested-ternary": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
            "args": "all",
            "argsIgnorePattern": "^_",
            "caughtErrors": "all",
            "caughtErrorsIgnorePattern": "^_",
            "destructuredArrayIgnorePattern": "^_",
            "varsIgnorePattern": "^_",
            "ignoreRestSiblings": true
        }
      ],
      "@typescript-eslint/no-unnecessary-condition": "error",
    },
  },
]);
