const importPlugin = require('eslint-plugin-import');

/**
 * Flat config replaces the whole rule per block — do not set `no-restricted-imports`
 * in a later override with only `patterns` or `paths`; spread from the helpers below.
 */
const apiImports = ['@api/*'];
const navigationImports = [
  '@navigation/*',
  '@src/navigation',
  '@src/navigation/*',
];
const basicImports = [
  '../*',
  '@src/components/*',
  '@src/core/*',
  '@src/api/*',
  '@src/api',
  ...navigationImports,
];

const restrictExpoUseRouter = {
  name: 'expo-router',
  importNames: ['useRouter'],
  message:
    'Use useAppRouter from @navigation instead of useRouter from expo-router.',
};

const restrictKeyboardAvoidingView = {
  name: 'react-native-keyboard-controller',
  importNames: ['KeyboardAvoidingView'],
  message:
    'Use FormKeyboardRoot from @components/KeyboardAvoidingView instead.',
};

const restrictKeyboardAwareScrollView = {
  name: 'react-native-keyboard-controller',
  importNames: ['KeyboardAwareScrollView'],
  message:
    'Use KeyboardAwareScrollView from @components/KeyboardAvoidingView instead.',
};

const restrictScrollView = {
  name: 'react-native',
  importNames: ['ScrollView'],
  message: 'Use ScrollView from @components/ScrollView instead.',
};

const restrictFlatList = {
  name: 'react-native',
  importNames: ['FlatList'],
  message: 'Use FlatList from @components/FlatList instead.',
};

const restrictedImportPaths = [
  {
    name: 'react-native',
    importNames: ['Alert'],
    message: 'Please use `showModal` from `useModal` hook instead',
  },
  restrictExpoUseRouter,
  restrictKeyboardAvoidingView,
  restrictKeyboardAwareScrollView,
  restrictScrollView,
  restrictFlatList,
  {
    name: '@src/utils/keyboardAvoiding',
    message: 'Keyboard utilities moved to @components/KeyboardAvoidingView.',
  },
];

const defaultRestrictedImportPatterns = [...basicImports, ...apiImports];

const pathsExcept = (...entriesToOmit) =>
  restrictedImportPaths.filter(
    (entry) =>
      !entriesToOmit.some(
        (omit) =>
          entry.name === omit.name &&
          (!omit.importNames ||
            (entry.importNames &&
              omit.importNames.every((importName) =>
                entry.importNames.includes(importName),
              ))),
      ),
  );

const noRestrictedImportsRule = (patterns, { omitPaths = [] } = {}) => [
  'error',
  {
    patterns,
    paths: omitPaths.length ? pathsExcept(...omitPaths) : restrictedImportPaths,
  },
];

const importEslintRules = {
  typescript: {
    files: ['**/*.{ts,tsx}'],
    extends: [
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
    ],
    rules: {
      'import/no-duplicates': 'error',
      'import/no-cycle': 'error',
      'import/exports-last': 'error',
      'import/group-exports': 'error',
      'import/prefer-default-export': 'error',
      'import/export': 'error',
      'import/no-unused-modules': 'error',
      'import/newline-after-import': 'error',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'unknown',
            ['sibling', 'parent'],
            'index',
            'object',
            'type',
          ],
        },
      ],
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
    },
  },
  javascript: {
    files: ['**/*.{js,ts,jsx,tsx}'],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule(
        defaultRestrictedImportPatterns,
      ),
    },
  },
  navigation: {
    files: ['src/navigation/**/*.{js,ts}'],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule([
        ...defaultRestrictedImportPatterns,
        '@navigation',
      ]),
    },
  },
  api: {
    files: ['src/api/**/*.{js,ts}'],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule([...basicImports]),
    },
  },
  appRouter: {
    files: ['src/navigation/useAppRouter.ts'],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule(
        [...defaultRestrictedImportPatterns, '@navigation'],
        { omitPaths: [restrictExpoUseRouter] },
      ),
    },
  },
  keyboardAvoidingComponent: {
    files: ['src/components/KeyboardAvoidingView/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule(
        defaultRestrictedImportPatterns,
        {
          omitPaths: [
            restrictKeyboardAvoidingView,
            restrictKeyboardAwareScrollView,
          ],
        },
      ),
    },
  },
  scrollComponents: {
    files: [
      'src/components/ScrollView/**/*.{ts,tsx}',
      'src/components/FlatList/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': noRestrictedImportsRule(
        defaultRestrictedImportPatterns,
        { omitPaths: [restrictScrollView, restrictFlatList] },
      ),
    },
  },
  excluded: {
    files: ['**/*types.ts', '**/*helpers.ts'],
    rules: {
      'import/prefer-default-export': 'off',
    },
  },
};

module.exports = importEslintRules;
