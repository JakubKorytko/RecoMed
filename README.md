## RecoMed – Mobile App (Expo + React Native)

RecoMed is a mobile application built with [Expo](https://expo.dev) and React Native.  
This project runs on **Android**, **iOS**, and the **web** from a single codebase.

Adapt this README as the app grows – add screenshots, API docs, and any domain‑specific details.

---

### Features

- **Cross‑platform**: Single codebase for Android, iOS, and web using Expo.
- **Modern stack**: React Native, TypeScript/JavaScript, and Expo Router (file‑based navigation).
- **Fast dev cycle**: Hot reloading, dev tools, and Expo Go for quick testing.
- **Scalable structure**: Clear separation of screens, components, and utilities.

---

### Tech Stack

- **Framework**: Expo / React Native
- **Language**: JavaScript or TypeScript (depending on how you configure the project)
- **Navigation**: Expo Router (file‑based routing in the `app` directory)
- **Package manager**: `npm` (you can switch to `yarn` or `pnpm` if you prefer)

---

### Getting Started

#### 1. Prerequisites

- **Node.js** (LTS recommended, e.g. 18+)
- **npm** (bundled with Node)
- **Git** (optional, but recommended)
- For running on devices/simulators:
  - Android Studio + emulator **or**
  - Xcode + iOS simulator (macOS only) **or**
  - Expo Go app on your physical device

#### 2. Install dependencies

```bash
npm install
```

#### 3. Start the development server

```bash
npx expo start
```

This will open the Expo Dev Tools in your browser, from where you can:

- Run on an **Android emulator**
- Run on an **iOS simulator**
- Open in **Expo Go** on a physical device
- Run in the **web** browser

---

### Common Scripts

- **Start dev server**

  ```bash
  npx expo start
  ```

- **Run tests** (if configured)

  ```bash
  npm test
  ```

- **Build a production bundle / app**  
  (adjust according to how you plan to distribute the app)

  ```bash
  npx expo prebuild        # optional native project generation
  npx expo run:android     # build & run Android
  npx expo run:ios         # build & run iOS (macOS only)
  npx expo export          # web build
  ```

Check `package.json` for all available scripts in this project.

---

### Project Structure

Current structure of the **mobile frontend** (backend lives in the separate `api` folder and will be moved to another repo):

- **`app/`** – Expo Router screens and routes (file‑based navigation).
  - **`app/_layout.tsx`** – Root layout and navigation configuration.
  - **`app/(tabs)/`** – Main tab navigator (home, cases, messages, community, profile, etc.).
  - **`app/all-physicians.tsx`** – List of all physicians.
  - **`app/physician/[id].tsx`** – Physician profile details.
  - **`app/case/[id].tsx`** – Single case view.
  - **`app/new-case.tsx`** – New case creation flow.
  - **`app/discussion/[id].tsx`** – Single discussion view.
  - **`app/new-discussion.tsx`** – New discussion creation.
  - **`app/chat/[id].tsx`** – Chat / messaging screen.
  - **`app/notifications.tsx`** – Notifications list.
  - **`app/drug-lookup.tsx`** – Drug lookup screen.
  - **`app/interaction-checker.tsx`** – Drug interaction checker screen.
  - **`app/edit-profile.tsx`** – Profile editing screen.
  - **`app/about.tsx`, `app/help-center.tsx`, `app/privacy-policy.tsx`, `app/terms-of-service.tsx`, `app/privacy-security.tsx`** – Static informational pages.

- **`src/`** – Core application logic and shared modules.
  - **`src/components/`** – Reusable UI components (cards, headers, buttons, list items, modals, forms, etc.).
  - **`src/core/`** – Core features, screens logic, hooks, and domain‑level building blocks.
  - **`src/api/`** – Frontend API client layer for talking to the backend (fetching cases, discussions, users, etc.).
  - **`src/content/`** – Static copy, configuration objects, and content definitions.
  - **`src/context/`** – React context providers (auth, theme, app‑level state, etc.).
  - **`src/theme/`** – Design tokens, colors, spacing and theming helpers.
  - **`src/utils/`** – Utility helpers and shared functions.
  - **`src/types/`** – Shared TypeScript type definitions.
  - **`src/values.ts`** – Centralized constants / value definitions.

- **`assets/`** – Images, icons, and other static assets used by the app.
- **`eslint-rules/`, `eslint.config.js`** – Custom ESLint configuration and rules.
- **`app.json`, `tsconfig.json`, `babel.config.js`** – Expo, TypeScript and Babel configuration.
- **`README.md`** – This file.

You primarily work in the `app` and `src` directories when building new features for the RecoMed mobile frontend.

---

### Environment & Configuration

RecoMed currently uses **Expo public environment variables** and `app.json` for configuration.

- **Public API base URL**
  - The frontend reads `process.env.EXPO_PUBLIC_API_BASE_URL` (see `src/values.ts`) to construct the backend API URL.
  - If this value is **not** set, it falls back to `http://localhost:8000/api`.

To configure this locally, create a `.env` file in the project root (or use your preferred method of setting env vars) and define:

```bash
EXPO_PUBLIC_API_BASE_URL=https://your-backend-domain.com/api
```

> Note: Expo only exposes variables prefixed with `EXPO_PUBLIC_` to the client bundle. Do **not** put secrets (tokens, private keys, etc.) in these variables.

Additional platform and app settings (name, icons, splash screen, Android/iOS options, etc.) live in `app.json` under the `expo` key.

---

### Development Notes

- **Code style**: Consider adding ESLint and Prettier for consistent code formatting.
- **Type safety**: If not already enabled, migrating to TypeScript is recommended for larger apps.
- **Git hooks**: Tools like Husky can help enforce formatting and tests before each commit.

---

### Troubleshooting

- **Metro bundler not starting / stuck**:
  - Stop all running Expo/Metro processes.
  - Clear cache:

    ```bash
    npx expo start -c
    ```

- **iOS / Android build issues**:
  - Ensure all native dependencies are installed correctly.
  - Reinstall `node_modules`:

    ```bash
    rm -rf node_modules
    npm install
    ```

- **Device not connecting**:
  - Make sure your device and development machine are on the same network.
  - Try switching from LAN to Tunnel in Expo Dev Tools.

---

### Contributing

1. Fork or create a feature branch.
2. Make your changes in small, focused commits.
3. Ensure the app runs and (if available) tests pass.
4. Open a pull request with a clear description of what you changed.

---

### License

Copyright (c) 2026 Jakub Korytko. All rights reserved.

Proprietary software - commercial use and redistribution are prohibited without prior written permission. See [LICENSE](LICENSE) for full terms.
