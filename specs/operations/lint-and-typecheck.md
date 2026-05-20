# Lint and Typecheck

## Commands

```bash
npm run lint       # expo lint (ESLint 9 flat config)
npm run ts-check   # tsc --noEmit
```

Run both before committing. They are the enforced quality gates until a full test suite exists.

## ESLint setup

Config: `eslint.config.js` (flat config).

Extends:

- `eslint-config-expo`
- `eslint-plugin-react-compiler` (recommended)
- `eslint-plugin-prettier/recommended`

Custom rule packs in `eslint-rules/`:

| Module | Purpose |
|--------|---------|
| `imports.js` | Import paths, banned patterns, `@api` / `@navigation` / `#app` enforcement |
| `typescript.js` | TS-specific rules and API typing helpers |
| `restricted-syntax.js` | AST restrictions (e.g. ref usage patterns) |

Notable global rules:

- `max-lines`: warn at 250
- `max-params`: error
- `eqeqeq`: always
- `no-nested-ternary`: error
- `@typescript-eslint/no-unused-vars`: error (underscore-prefixed ignored)
- `@typescript-eslint/no-unnecessary-condition`: error

Domain-specific import rules prevent screens from importing `expo-router` directly (use `@navigation`) and from bypassing `@api` for HTTP.

## React Compiler script

Babel enables React Compiler in `babel.config.js` (`compilationMode: 'infer'`).

Standalone check:

```bash
npm run react-compiler       # default paths in script
npm run react-compiler-all   # scans app/ and src/
```

Implementation: `scripts/react-compiler.ts` via `tsx`.

## Prettier

Integrated through `eslint-plugin-prettier`. Formatting issues surface as ESLint errors when running `npm run lint`.

Project config: `.prettierrc`.

## Typecheck details

`tsconfig.json`:

- `strict: true`
- Path aliases for `@src`, `@api`, `@navigation`, `#app`, `@components`
- Includes `.expo/types/**/*.ts` for typed Expo Router routes

If typed routes are missing after clone, run `npx expo start` once to generate `.expo/types`.

## Pre-commit recommendations

Without mandating a hook manager, a practical local workflow:

```bash
npm run lint && npm run ts-check
```

Optional: add Husky + lint-staged to run the same on staged `*.{ts,tsx}` files. Do not commit `.env` (secrets are not used client-side, but LAN URLs are machine-specific).

Do not skip hooks with `--no-verify` unless fixing hook configuration itself.
