# Technology Stack

## Runtime

| Technology | Version (package.json) | Role |
|------------|------------------------|------|
| **Expo SDK** | ~54.0.30 | Tooling, native modules, Metro |
| **React** | 19.1.0 | UI |
| **React Native** | 0.81.5 | iOS, Android, native primitives |
| **React DOM / RN Web** | 19.1.0 / ~0.21.0 | Web target |
| **Expo Router** | ~6.0.23 | File-based navigation |
| **TypeScript** | ~5.9.2 | Strict mode (`tsconfig.json`) |

`app.json` enables **New Architecture** (`newArchEnabled: true`) and **typed routes** + **React Compiler** experiments.

## Navigation

- **expo-router** (Stack in root and tab group).
- **@react-navigation/native** and related packages as transitive deps for router integration.
- Custom **`useAppRouter`** wrapper in `src/navigation` for typed navigation helpers.

## Styling

- **React Native `StyleSheet`** per component/feature.
- **Design tokens**: `src/theme/colors.ts`, `typography.ts`, `sizes.ts`, `breakpoints.ts`.
- **ThemeContext**: Persists `themeMode` (light / dark / system) via Storage.
- **expo-linear-gradient**, **expo-image** for media and gradients.
- No Tailwind or styled-components; co-located styles files (e.g. `styles.ts` next to components).

## Key libraries

| Library | Use |
|---------|-----|
| **react-native-reanimated** | Animations |
| **react-native-gesture-handler** | Gestures; root wrapper required |
| **react-native-keyboard-controller** | Keyboard-aware scroll and avoidance |
| **expo-secure-store** | Native auth token storage |
| **expo-image-picker** | Avatars and attachments |
| **expo-haptics** | Tactile feedback where used |
| **expo-splash-screen** | Launch splash (configured in `app.json`) |
| **expo-web-browser** | External links |
| **type-fest** | Utility types (CamelCase, etc.) in API layer |

## Tooling

| Tool | Config | Purpose |
|------|--------|---------|
| **ESLint** | `eslint.config.js`, `eslint-config-expo` | Lint; import rules, React Compiler plugin |
| **Prettier** | `.prettierrc` | Formatting |
| **React Compiler** | `babel-plugin-react-compiler` in `babel.config.js`; `npm run react-compiler` script | Automatic memoization |
| **babel-plugin-module-resolver** | `babel.config.js` | Path aliases for Metro |

## npm scripts

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `expo start` | Metro dev server |
| `web` | `expo start --web` | Run in browser |
| `android` | `expo start --android` | Android emulator |
| `ios` | `expo start --ios` | iOS simulator (macOS) |
| `lint` | `expo lint` | ESLint |
| `ts-check` | `tsc --noEmit` | Typecheck without emit |
| `react-compiler` | `tsx ./scripts/react-compiler.ts` | Compiler diagnostics on paths |
| `reset-project` | node script | Template cleanup (rarely needed) |

Clear Metro cache when needed: `npx expo start -c`.

## Backend contract

- **REST**: JSON over HTTPS (HTTP allowed in local Android via `usesCleartextTraffic`).
- **Auth header**: `Authorization: Token <token>`.
- **WebSockets**: Ticket query param on chat/notification paths.
- **Source of truth**: **RecoMedAPI** docs and published OpenAPI; client transforms assume snake_case JSON on the wire (`DjangoTransform`).
