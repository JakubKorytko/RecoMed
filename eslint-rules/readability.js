/**
 * Style rules: discourage ReturnType<> when an explicit type is preferable,
 * and consequent-only if towers with more than two stacked ifs (three `if`s
 * in one consequent branch: outer + two nested). `else if` is not matched.
 */
const readabilityRules = {
  typescript: {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.spec.{ts,tsx}', '**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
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

module.exports = readabilityRules;
