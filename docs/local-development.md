# Local development

## Prerequisites

- Node.js 22.13 or newer
- npm
- **RecoMedAPI** running for full functionality (see [connecting-to-backend.md](connecting-to-backend.md); refer to RecoMedAPI docs for setup)

## First run

```bash
npm install
cp .env.example .env
npx expo start
```

In the Expo CLI terminal:

| Key | Action                                              |
| --- | --------------------------------------------------- |
| `w` | Open web                                            |
| `a` | Android emulator                                    |
| `i` | iOS simulator (macOS)                               |
| `r` | Reload                                              |
| `c` | Clear Metro cache and restart (`npx expo start -c`) |

## Quality checks

```bash
npm run check   # lint, TypeScript, React Compiler and, when installed, tutorials
npm test
```

## Project conventions

- **Routes** live in `app/` (Expo Router).
- **Feature code** lives in `src/core/` (import alias `#app/Feature/...`).
- **API** calls go through `@api` (`useAPI`, `callAPI`) - do not fetch ad hoc in screens.
- **Layouts**: use `useResponsiveLayout()` and split UI into `Compact.tsx` / `Wide.tsx`.

## Dev tools

- **Ctrl+D** (web/desktop): opens the in-app dev settings modal when authenticated.
- **Dev banner**: visible in development builds via `DevSettingsBanner`.

## Troubleshooting

### Metro stuck or stale bundle

```bash
npx expo start -c
```

### `node_modules` issues

```bash
rm -rf node_modules
npm install
```

### Type errors after pulling

```bash
npm run ts-check
```

Ensure `.expo/types` is generated (run `expo start` once).

### Cannot reach API

See [connecting-to-backend.md](connecting-to-backend.md).
