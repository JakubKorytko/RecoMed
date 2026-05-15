const importPlugin = require("eslint-plugin-import");

const apiImports = ["@api/*"];
const navigationImports = ["@navigation/*", "@src/navigation", "@src/navigation/*"];
const basicImports = [
  "../*",
  "@src/components/*",
  "@src/core/*",
  "@src/api/*",
  "@src/api",
  ...navigationImports,
];

const importEslintRules = {
  typescript: {
      files: ['**/*.{ts,tsx}'],
      extends: [
        importPlugin.flatConfigs.recommended,
        importPlugin.flatConfigs.typescript
      ],
      rules: {
        'import/no-duplicates': 'error',
        'import/no-cycle': 'error',
        'import/exports-last': 'error',
        'import/group-exports': 'error',
        "import/prefer-default-export": 'error',
        'import/export': 'error',
        'import/no-unused-modules': 'error',
        'import/newline-after-import': 'error',
        "import/order": ["error", {
          "groups": [
            "builtin",
            "external",
            "internal",
            "unknown",
            ["sibling", "parent"],
            "index",
            "object",
            "type"
          ],
        }],
        '@typescript-eslint/consistent-type-imports': [
          'error',
          {
            prefer: 'type-imports',
            fixStyle: 'separate-type-imports',
          },
        ],
        '@typescript-eslint/consistent-type-exports': [
          'error',
          {
            fixMixedExportsWithInlineTypeSpecifier: false,
          },
        ],
      }
    },
  javascript: {
    files: ["**/*.{js,ts,jsx,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [...basicImports, ...apiImports],
          paths: [
            {
              name: 'react-native',
              importNames: ['Alert'],
              message: 'Please use `showModal` from `useModal` hook instead'
            },
            {
              name: 'react',
              importNames: ['memo', 'useMemo'],
              message: 'Do not use manual memoization'
            },
            {
              name: 'react',
              importNames: ['useCallback'],
              message: 'Do not use manual memoization. If the reason for import is useFocusEffect, you can silence this rule'
            },
            {
              name: 'react',
              importNames: ['useRef'],
              message: 'Refs are essentially anti-patern and a hack. Is it really necessary to use ref here? Can\'t you extract pure logic? Silence only if necessary'
            },
            {
              name: 'expo-router',
              importNames: ['useRouter'],
              message:
                'Use useAppRouter from @navigation instead of useRouter from expo-router.',
            },
            ]
        },
      ],
    },
  },
  appRouter: {
    files: ['src/navigation/useAppRouter.ts'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
  navigation: {
    files: ['src/navigation/**/*.{js,ts}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [...basicImports, ...apiImports, '@navigation'],
        },
      ],
    },
  },
  api: {
    files: ["src/api/**/*.{js,ts}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [...basicImports] },
      ],
    },

  },
  excluded: {
    files: ['**/*types.ts', '**/*helpers.ts'],
    rules: {
      'import/prefer-default-export': 'off',
    }
  }
};

module.exports = importEslintRules;
