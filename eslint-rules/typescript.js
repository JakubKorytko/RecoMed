const tsEslint = require('typescript-eslint');

// eslint-config-expo already registers @typescript-eslint; skip base config that redefines it.
const recommendedTypeChecked = tsEslint.configs.recommendedTypeChecked.filter(
  (config) => !config.plugins?.['@typescript-eslint'],
);

const typescriptEslintRules = {
  recommended: recommendedTypeChecked,
  additional: {
    languageOptions: {
      parserOptions: {
        project: true,
      },
    },
  },
  api: {
    files: ["src/api/**/*.model.{ts,tsx}"],
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      'import/prefer-default-export': 'error',
    },
  },
}

module.exports = typescriptEslintRules;
