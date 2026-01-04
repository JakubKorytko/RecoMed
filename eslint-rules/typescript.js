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
}

module.exports = typescriptEslintRules;
