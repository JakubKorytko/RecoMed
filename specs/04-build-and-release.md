# Build and Release

## Development workflows

| Mode | How | When |
|------|-----|------|
| **Expo Go** | `npx expo start`, scan QR | Fastest iteration; limited native modules (project uses secure-store, etc. - verify compatibility) |
| **Dev client** | `npx expo prebuild` + `npx expo run:android` / `run:ios` | Needed when native config changes or Go lacks a module |
| **Web** | `npm run web` | Browser dev; API at loopback or LAN IP |

Local API defaults (no `.env`): Android emulator `http://10.0.2.2:8000/api`, iOS simulator and web `http://127.0.0.1:8000/api` (`src/utils/resolveApiUrl.ts`).

## Web export

`app.json` sets `web.output` to **`static`**.

```bash
npx expo export --platform web
```

Output is suitable for static hosting (CDN, S3, etc.). Set `EXPO_PUBLIC_API_BASE_URL` at build time for each environment.

## Native builds (local)

After `expo prebuild` (generates `android/` / `ios/`):

```bash
npx expo run:android
npx expo run:ios
```

Requires Android SDK / Xcode respectively. Package id: **`com.jakub.recomed`** (Android).

## EAS Build / Submit

**Not configured** in this repo (no `eas.json`). When adopted:

- Use EAS profiles for `development`, `preview`, `production`.
- Inject `EXPO_PUBLIC_*` and `ENV=production` via EAS secrets / env.
- Submit with `eas submit` after store credentials are configured.

Until then, release builds are manual via local `run:*` or future EAS setup.

## Environment-specific bundles

| Variable | Effect |
|----------|--------|
| `EXPO_PUBLIC_API_BASE_URL` | Baked into JS bundle at build time |
| `EXPO_PUBLIC_API_BASE_URL_ANDROID` / `_IOS` | Platform override if shared unset |
| `EXPO_PUBLIC_BETA_*` | Feature flags (see `05-configuration.md`) |
| `ENV` | `development` (default) or `production`; gates dev banner and Ctrl+D dev modal |

Expo only inlines variables prefixed with **`EXPO_PUBLIC_`**. Rebuild after env changes.

## App identifiers (`app.json`)

| Field | Value |
|-------|-------|
| `name` | RecoMed |
| `slug` | RecoMed |
| `version` | 1.0.0 (also `package.json`) |
| `scheme` | `recomed` (deep links) |
| `android.package` | `com.jakub.recomed` |
| `orientation` | portrait |
| `userInterfaceStyle` | automatic |

**Plugins**: `expo-router`, `expo-splash-screen`, `expo-secure-store`.

**Android**: adaptive icons under `assets/images/`, `usesCleartextTraffic: true` for local HTTP, edge-to-edge enabled.

**iOS**: tablet supported.

## OTA updates (Expo Updates)

**Not enabled** in current `app.json` (no `updates` URL or runtime version policy). Releases today are store/binary or web static redeploys. If Expo Updates is added later, document channel strategy (preview vs production) here.

## Store assets

| Asset | Path |
|-------|------|
| App icon | `assets/images/icon.png` |
| Android adaptive | `android-icon-foreground.png`, `background`, `monochrome` |
| Splash | `assets/images/splash-icon.png` (200px, `#E6F4FE` background) |
| Web favicon | `assets/images/favicon.png` |

Replace these before production store submission; keep safe areas per platform guidelines.
