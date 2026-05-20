# Local Development

## Prerequisites

- **Node.js** 18 or newer (LTS recommended)
- **npm** (ships with Node)
- **Expo CLI** via `npx expo` (no global install required)
- **RecoMedAPI** running locally for auth, cases, chat, and uploads (default `http://127.0.0.1:8000/api`)

Optional: Android Studio (emulator), Xcode (iOS simulator, macOS only), Expo Go on a physical device.

## First run

```bash
cd RecoMed
npm install
cp .env.example .env
npx expo start
```

In the Expo dev tools terminal:

| Key | Action |
|-----|--------|
| w | Open web |
| a | Android emulator |
| i | iOS simulator |
| r | Reload app |
| c | Clear Metro cache (same as `npx expo start -c`) |

Shortcut scripts from `package.json`:

```bash
npm run web       # expo start --web
npm run android   # expo start --android
npm run ios       # expo start --ios
```

## Cache clear

If bundles are stale or modules fail to resolve after a pull:

```bash
npx expo start -c
```

For deeper resets: remove `node_modules` and reinstall (`rm -rf node_modules && npm install`).

## Path aliases

See `tsconfig.json` / `babel.config.js` (`@src`, `@api`, `@components`, `#app` -> `src/core`). Run `npm run ts-check` after refactors.

## Quality checks

```bash
npm run lint
npm run ts-check
```

Optional React Compiler analysis:

```bash
npm run react-compiler-all
```

## Project conventions

- Routes in `app/`; feature UI in `src/core/` (`#app/...`).
- API via `@api` only.
- Responsive screens split into `Compact.tsx` and `Wide.tsx` using `useResponsiveLayout()`.

## Dev tools

- **Ctrl+D** (when authenticated): opens dev settings modal.
- **DevSettingsBanner**: shown when `values.env === 'development'`.

## Further reading

Step-by-step runbook with troubleshooting: [docs/local-development.md](../../docs/local-development.md).

Backend URL and device networking: [connecting-to-backend.md](connecting-to-backend.md).
