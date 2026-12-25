# RecoMed

Cross-platform client for **RecoMed** - medical collaboration for clinicians. Built with **Expo** and **React Native**, targeting **iOS**, **Android**, and **web** from one codebase.

Pairs with the **RecoMedAPI** backend (Django REST + WebSockets). The backend repository is private, so this one covers the client only; its behavior is described in [`specs/`](specs/). To run the app without the backend, see [Build your own app](#build-your-own-app).

---

## At a glance

|                 |                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------------- |
| **Framework**   | Expo 57, React 19, React Native, TypeScript                                                     |
| **Navigation**  | Expo Router (file-based routes in `app/`)                                                       |
| **API**         | REST via `src/api` (`useAPI` / `callAPI`) + WebSockets for chat & notifications                 |
| **Auth**        | DRF token stored securely; `AuthGate` + profile completion flow                                 |
| **Layouts**     | Responsive **Compact** (phone) / **Wide** (tablet & web) per screen                             |
| **Backend URL** | `EXPO_PUBLIC_API_BASE_URL` (see [docs/connecting-to-backend.md](docs/connecting-to-backend.md)) |

---

## Quick start

**Prerequisites:** Node.js 18+ (LTS), npm, and a backend: either the public demo API (see [Build your own app](#build-your-own-app)) or, with access to the private repository, RecoMedAPI running locally (default `http://127.0.0.1:8000/api`).

```bash
git clone <repo-url> && cd RecoMed
npm install
cp .env.example .env    # API URL - see .env.example for all options
npx expo start
```

Then press **w** (web), **a** (Android emulator), or **i** (iOS simulator), or scan the QR code in **Expo Go** on a device.

| Target              | Typical API URL (if unset)                |
| ------------------- | ----------------------------------------- |
| Web / iOS simulator | `http://127.0.0.1:8000/api`               |
| Android emulator    | `http://10.0.2.2:8000/api`                |
| Physical device     | `http://<your-lan-ip>:8000/api` in `.env` |

Full backend wiring: **[docs/connecting-to-backend.md](docs/connecting-to-backend.md)**

### Scripts

| Command                        | Description                 |
| ------------------------------ | --------------------------- |
| `npm start` / `npx expo start` | Dev server (Metro)          |
| `npm run web`                  | Web in browser              |
| `npm run android`              | Android emulator            |
| `npm run ios`                  | iOS simulator (macOS)       |
| `npm run lint`                 | ESLint                      |
| `npm run ts-check`             | TypeScript (`tsc --noEmit`) |

Clear Metro cache if bundling acts up: `npx expo start -c`

---

## Build your own app

The public demo runs in the browser. To run RecoMed on your phone, build it from this repository against the demo API.

```bash
git clone https://github.com/JakubKorytko/RecoMed.git && cd RecoMed
npm install
cp .env.example .env
```

Set these two values in `.env`:

```bash
EXPO_PUBLIC_API_BASE_URL=https://api.recomed.korytko.dev/api
EXPO_PUBLIC_DEMO=true
```

**Quickest, with Expo Go:** install Expo Go (SDK 57) on the phone, run `npx expo start` and scan the QR code. The phone and the computer must be on the same network.

**Standalone app:** needs the native toolchain of the platform.

```bash
# Android: Android Studio with an SDK and a connected device or emulator
npx expo run:android --variant release

# iOS: macOS with Xcode; a physical iPhone also needs a signing team
npx expo run:ios --configuration Release
```

---

## Documentation

### Specifications (`specs/`)

Product and client architecture - readable without diving into every component. Start at **[specs/README.md](specs/README.md)**.

|                                                                                                                    |                                                    |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [Overview](specs/01-overview.md) · [Architecture](specs/02-architecture.md) · [Tech stack](specs/03-tech-stack.md) | Big picture                                        |
| [Authentication](specs/06-authentication.md) · [Authorization](specs/07-authorization.md)                          | Session & roles                                    |
| [State & caching](specs/10-state-and-caching.md) · [API integration](specs/12-api-integration.md)                  | Data layer                                         |
| [Layout & theming](specs/11-layout-and-theming.md) · [Realtime](specs/09-realtime.md)                              | UI & sockets                                       |
| [domains/](specs/domains/)                                                                                         | Cases, chat, drugs, recommendations, moderation, … |
| [api/](specs/api/)                                                                                                 | Navigation, API client, WebSocket protocol         |

### Runbooks (`docs/`)

| Guide                                                               | Topic                                                |
| ------------------------------------------------------------------- | ---------------------------------------------------- |
| [docs/README.md](docs/README.md)                                    | Index                                                |
| [local-development.md](docs/local-development.md)                   | Expo, lint, ts-check, troubleshooting                |
| [connecting-to-backend.md](docs/connecting-to-backend.md)           | Env vars, LAN IP, emulator defaults                  |
| [local-test-credentials.md](docs/local-test-credentials.md)         | Mock users after seeding (needs the private backend) |
| [android-ios-device-testing.md](docs/android-ios-device-testing.md) | Physical devices & Expo Go                           |
| [web-target.md](docs/web-target.md)                                 | Running and layout on web                            |
| [staging-deployment.md](docs/staging-deployment.md)                 | Web staging build: env flags, AuthGate, Docker       |

Backend setup is documented in the private **RecoMedAPI** repository. Interactive API docs when API is up: `http://localhost:8000/api/docs/`

---

## What the app includes

| Area               | Routes (examples)                                                    | Notes                          |
| ------------------ | -------------------------------------------------------------------- | ------------------------------ |
| Home               | `(tabs)/index`                                                       | Activity feed                  |
| Cases              | `(tabs)/cases`, `case/[id]`, `case/new`, `case/recommendations/[id]` | Comments, AI recommendation UI |
| Community          | `(tabs)/community`, `discussion/[id]`, `discussion/new`              | Discussions                    |
| Messages           | `(tabs)/messages`, `messages/[id]`                                   | Chat + WebSocket               |
| Physicians         | `physicians/all`, `physicians/[id]`                                  | Directory & profiles           |
| Tools              | `tools/drug-lookup`, `tools/interaction-checker`                     | DailyMed search & interactions |
| Profile & settings | `(tabs)/profile`, `settings/*`                                       | Edit profile, security, legal  |
| Auth               | `auth/login`, `auth/register`, `auth/complete-profile`               | Token auth                     |
| Admin              | `admin/moderation`                                                   | Role-gated moderation          |

Screen-level behavior: **[specs/domains/](specs/domains/)**

---

## Project layout

```
RecoMed/
├── app/                 # Expo Router screens (routes only, thin wrappers)
├── src/
│   ├── api/             # HTTP client, hooks, endpoint models, WebSocket helpers
│   ├── core/            # Feature logic (#app/* import alias)
│   ├── components/      # Shared UI
│   ├── context/         # Theme, DataBank (user), Content, modals, …
│   ├── theme/           # Colors, tokens
│   └── utils/           # Helpers (resolveApiUrl, dates, …)
├── assets/              # Images & fonts
├── specs/               # Client specifications
├── docs/                # Local dev runbooks
├── app.json             # Expo config
└── .env.example         # EXPO_PUBLIC_* template
```

**Path aliases** (see `tsconfig.json`): `@src/*`, `@api`, `@components/*`, `#app/*` -> `src/core/*`.

### Architecture notes

- **`app/`** wires routes; **`src/core/`** holds screens as `Compact.tsx` / `Wide.tsx` plus hooks.
- **`useResponsiveLayout()`** picks layout; wide view uses side **`PersistentNavBar`** (see `AuthenticatedShell`).
- **`useAPI('user$getCurrentUser')`** in `DataBankContext` drives auth state; **`AuthGate`** protects routes.
- **WebSockets** use a short-lived ticket from the API (`src/core/WebSocket/auth.ts`).

Details: [specs/02-architecture.md](specs/02-architecture.md)

---

## Configuration

Expo exposes only **`EXPO_PUBLIC_*`** variables to the bundle (never secrets).

```bash
# .env (see .env.example)
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.10:8000/api
```

Resolution order: shared URL -> platform-specific (`_ANDROID` / `_IOS`) -> emulator defaults. Implementation: `src/utils/resolveApiUrl.ts`

---

## License

Copyright (c) 2026 Jakub Korytko.

Source-available under the **[PolyForm Noncommercial License 1.0.0](LICENSE)**: noncommercial use, changes and redistribution are allowed. Commercial use needs separate written permission: recomed@korytko.me.
