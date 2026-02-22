const tsEslint = require('typescript-eslint');

const typescriptEslintRules = {
  recommended: tsEslint.configs.recommendedTypeChecked,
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
