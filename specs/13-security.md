# Security

## Token storage

Auth token key: `Storage.keys.authToken` (`'auth_token'`).

Native (iOS/Android): `src/Storage/index.native.ts` uses `expo-secure-store` (`SecureStore.getItemAsync` / `setItemAsync` / `deleteItemAsync`).

Web: `src/Storage/index.ts` uses `localStorage` for the same keys (async API for cross-platform parity).

`AuthSession` (`src/api/helpers/authSession.ts`) is the only module that should read/write the auth token for API use: `persistAuthToken`, `getAuthToken`, `clearAuthToken`.

`bindRoutes` `apiRequest` attaches `Authorization: Token <token>` per request from `Storage` (not a global header singleton).

## No secrets in EXPO_PUBLIC_ vars

Public env vars (`EXPO_PUBLIC_API_BASE_URL`, `EXPO_PUBLIC_BETA_*`, etc.) are embedded in the client bundle. Only non-secret configuration belongs there.

Auth tokens and WebSocket tickets are never placed in env vars; tickets are fetched at runtime over authenticated REST.

`values.ts` beta flags read `EXPO_PUBLIC_BETA_*` for feature toggles only.

## HTTPS / WSS in production

`resolveApiUrl` defaults to `http://127.0.0.1:8000/api` (or `10.0.2.2` on Android emulator) for local dev.

Production builds must set `EXPO_PUBLIC_API_BASE_URL` to an `https://.../api` origin so REST and derived WebSocket URLs use `wss:`.

Android dev `app.json` may set `usesCleartextTraffic` for localhost; do not rely on cleartext in release builds.

## Deep link / scheme considerations

`app.json` scheme: `recomed` - used by Expo Router linking. Deep links should not carry long-lived credentials; route users through login if no token.

OAuth or password-reset links should land on auth screens that exchange codes server-side, not pass tokens in query strings stored in logs.

## Session clearing on logout

`user$logout` (`src/api/endpoints/user/index.ts`) wraps the API call with `logoutAndClearSession`:

  1. `POST /users/logout/`
  2. `AuthSession.clearAuthToken()`
  3. `APISessionCache.clearSessionCache()`

Profile tab and complete-profile flow call `callAPI('user$logout', ...)`.

Account security password change / delete account use `clearAuthAndGoLogin`: `Storage.removeItem(authToken)`, `refreshCurrentUser()`, `router.replace('/auth/login')` - should align with `AuthSession.clearAuthToken` and cache clear where server session ends.

WebSocket listeners close when `currentUser` becomes unavailable (`NotificationListener` effect cleanup).

## Client-side moderation and report flows

`ReportModal` + `useSubmitReport` (`src/components/ReportModal/`):

  - `callAPI('reports$createReport', { targetType, targetId, reason, details })`.
  - Optional moderator path: `resolveReport`, `banUser` with duration.

Chat, cases, discussions, and profiles set `reportTarget` and open `ReportModal` from screen actions.

Blocked users: `settings/blocked-users`, `user$blockUser` / `unblockUser` APIs.

Admin/moderation screens under `app/admin/moderation` for staff roles.

## Privacy screens

Routes (card presentation from root stack):

  - `app/settings/privacy-policy.tsx`
  - `app/settings/terms-of-service.tsx`
  - `app/settings/privacy-security.tsx` - entry to security-related settings
  - `app/settings/account-security.tsx` - password change, delete account, sessions copy

Content strings live under `src/content` for legal and account-security copy.

Support/about screens (`help-center`, `about`) linked from profile; no PHI should be logged to console in production.
