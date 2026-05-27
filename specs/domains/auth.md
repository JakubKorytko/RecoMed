# Auth

**Backend:** user routes and permissions are defined on the API server (OpenAPI when docs are enabled).

Routes (`app/auth/`):
- `login.tsx`       - Sign in
- `register.tsx`    - Create account
- `reset-password.tsx` - Request link or confirm reset (uid + token params)
- `complete-profile.tsx` - Profile completion gate

Core (`src/core/Auth/`):
- `LoginForm`, `RegisterForm` - Presentational forms
- `validation.ts` - `buildRequiredFieldErrors` for required-field checks

## Staging build flags

Parsed in `src/utils/featureFlags.ts` from Expo env (embedded at web build time):

| Variable | Local dev (unset) | Staging |
|----------|-------------------|---------|
| `EXPO_PUBLIC_REGISTRATION_ENABLED` | `true` | `false` |
| `EXPO_PUBLIC_PASSWORD_RESET_ENABLED` | `true` | `false` |

Set `ENV=staging` in `.env.staging.example` or `.env` for Docker/web builds so dev-only UI and verbose API logging are off.

When both flags are false, `LoginForm` shows invite-only copy and hides Create account / Forgot password. The API should disable the matching server-side flags so register/reset endpoints return 404.

Details: [docs/staging-deployment.md](../../docs/staging-deployment.md).

## Login (`app/auth/login.tsx`)

- Fields: `username`, `password` (pre-filled username from register redirect via `?username=`)
- Client validation: both fields required (content keys `login.usernameRequired`, `login.passwordRequired`)
- API: `user$login` with trimmed username (`publicApi` - no stored token required)
- On success: `AuthSession.persistAuthToken`, `refreshCurrentUser`, `router.replace('/(tabs)')` (or complete-profile if `isProfileComplete` is false)
- Errors: generic `couldNotSignIn`; `account_banned` shows reason/until or permanent ban message
- `AuthPreferencesBar`: language/theme shortcuts on auth screens
- Register / reset links only when the matching `EXPO_PUBLIC_*` flag is enabled

## Register (`app/auth/register.tsx`)

- Available only when `isRegistrationEnabled()` is true; otherwise `AuthGate` redirects to login (including direct `/auth/register` URLs)
- Fields: `username`, `email`, `password` (`passwordConfirm` sent equal to `password`)
- Client validation: `email`, `username`, `password` required
- API: `user$register` (`publicApi`)
- On success: clears stored auth token, redirects to `/auth/login?username=...`
- Server errors mapped to field errors (`username`, `email`, `password`) or form-level message

## Reset password (`app/auth/reset-password.tsx`)

- Available only when `isPasswordResetEnabled()` is true; otherwise redirect to login
- Without `uid`+`token`: `SendResetPasswordLink` (email flow)
- With `uid`+`token`: `ConfirmResetPassword` (set new password)
- Public route when enabled; no stored app token required (`publicApi` reset methods)

## Complete profile (`app/auth/complete-profile.tsx`)

- Reuses `ProfileEdit` sections: `ProfilePhoto`, `BasicInfo`, `ProfessionalInfo`, `AboutSection`, optional `VerificationBanner`
- `ProfileEditProvider` + `ProfileEditLayout` (no back, wide save action)
- Completion notice with sign-out (`user$logout`, clear token, refresh user, go to login)
- Gate enforced by `AuthGate` via `getProfileCompletionRedirect`

## Token persistence

- `AuthSession` (`src/api/helpers/authSession.ts`): `persistAuthToken`, `getAuthToken`, `clearAuthToken`
- Backed by `Storage.keys.authToken` (secure storage abstraction)
- Login persists token; register does not auto-login
- Logout (profile, complete-profile, account delete): `user$logout` + clear token

## `AuthGate` (`src/components/AuthGate/index.tsx`)

Mounted in `app/_layout.tsx`. Controls redirects and blocks protected UI while auth resolves.

Public routes (flag-aware):
- `/auth/login` - always
- `/auth/register` - only when `isRegistrationEnabled()`
- `/auth/reset-password` - only when `isPasswordResetEnabled()`

`app/_layout.tsx` and `Header` use the same flags so register/reset are not treated as main-app auth screens when disabled.

Rules:
1. No stored token and not public -> replace `/auth/login`
2. Stored token but user fetch failed after retry -> clear token, redirect login if not public
3. Stored token + user loaded on auth route -> replace `/(tabs)` or complete-profile per guard
4. Stored token + user loaded + incomplete profile -> replace `/auth/complete-profile` (except already there or enabled reset route)
5. Profile complete on complete-profile route -> replace `/(tabs)`

**Global 401 handler:** `callAPI` clears the token and calls `notifyUnauthorized()` (wired in `AuthGate` to redirect login) for any authenticated route except login, register, and reset APIs.

Blocking overlay: non-auth routes while token unknown, missing, or user still loading/idle.

Retry: one `refreshCurrentUser` when token exists but user is `null` and status `idle`/`failed`/`fatal`.

`DataBankProvider` skips `user$getCurrentUser` until a token exists in storage (`skip` on `useAPI`).

## Profile completion guard

`src/components/AuthGate/profileCompletionGuard.ts`:
- `isProfileComplete` `false` -> force `/auth/complete-profile`
- `isProfileComplete` `true` on complete-profile -> `/(tabs)`

Uses `currentUser.isProfileComplete` from `DataBank` after `user$getCurrentUser`.

## Form validation summary

- Auth screens use `buildRequiredFieldErrors` (trim empty strings)
- Register additionally parses Django-style field error objects from API
- No password strength UI beyond server validation

## API client (staging builds)

- Read endpoints use `authApi` (`AuthMiddleware`): cases, discussions, feed, stats, drugs, and most user routes require a stored token before `fetch`.
- `isDeployedEnvironment()` (`ENV` is `staging` or `production`) disables verbose `callAPI` / `bindRoutes` logging (no request bodies on login).

## Related

- [06-authentication.md](../06-authentication.md) (client-wide auth + API headers)
- [docs/staging-deployment.md](../../docs/staging-deployment.md)
- WebSocket ticket: `buildAuthenticatedWebSocketUrl` uses `AuthSession` token
