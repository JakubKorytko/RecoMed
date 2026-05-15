/**
 * Single source for `no-restricted-syntax` selectors. Flat config replaces the
 * whole rule per block — do not set this rule elsewhere or selectors are lost.
 */
const restrictedSyntaxRules = {
  typescript: {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.spec.{ts,tsx}', '**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'ImportDeclaration[importKind!=type] ImportSpecifier[importKind=type]',
          message:
            'Do not mix type and value imports. Use a separate `import type` statement.',
        },
        {
          selector:
            'ExportNamedDeclaration[exportKind!=type] ExportSpecifier[exportKind=type]',
          message:
            'Do not mix type and value exports. Use a separate `export type` statement.',
        },
        {
          selector: "TSTypeReference[typeName.name='ReturnType']",
          message:
            "Are you sure you can't determine the return type explicitly (named type, interface, or type alias)? If it is truly inexpressible, add a narrow eslint-disable with a short justification.",
        },
        {
          selector:
            'IfStatement > BlockStatement > IfStatement > BlockStatement > IfStatement',
          message:
            'Avoid more than two consequent nested if statements in one branch (three stacked ifs); prefer early returns, guard clauses, or a small helper.',
        },
      ],
    },
  },
};

module.exports = restrictedSyntaxRules;
