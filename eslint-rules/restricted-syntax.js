/**
 * Single source for `no-restricted-syntax` selectors. Flat config replaces the
 * whole rule per block — do not set this rule elsewhere or selectors are lost.
 */
const restrictHookCall = (name, message) => [
  {
    selector: `CallExpression[callee.name='${name}']`,
    message,
  },
  {
    selector: `CallExpression[callee.type='MemberExpression'][callee.property.name='${name}']`,
    message,
  },
];

const manualMemoizationMessage =
  'Do not use manual memoization. Add eslint-disable-next-line no-restricted-syntax with a short justification on this line if unavoidable.';

const useRefMessage =
  "Refs are a last resort. Is a ref really necessary here? Prefer state or extracted logic. Add eslint-disable-next-line no-restricted-syntax with a short justification on this line only if unavoidable.";

const restrictedHookCalls = [
  ...restrictHookCall('useRef', useRefMessage),
  ...restrictHookCall(
    'useCallback',
    `${manualMemoizationMessage} If required only as the callback argument to useFocusEffect, disable this line.`,
  ),
  ...restrictHookCall('useMemo', manualMemoizationMessage),
  ...restrictHookCall('memo', manualMemoizationMessage),
];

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
        {
          selector:
            "BinaryExpression[operator='+'][right.type='Literal'][right.value=/^[0-9A-Fa-f]{2}$/]",
          message:
            'Do not append hex alpha to a color. Use withAlpha(color, level) from @src/theme/withAlpha.',
        },
        ...restrictedHookCalls,
      ],
    },
  },
};

module.exports = restrictedSyntaxRules;
