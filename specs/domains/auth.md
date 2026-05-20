# Auth

**Backend:** Refer to **RecoMedAPI** docs · users routes in OpenAPI

Routes (`app/auth/`):
- `login.tsx`       - Sign in
- `register.tsx`    - Create account
- `reset-password.tsx` - Request link or confirm reset (uid + token params)
- `complete-profile.tsx` - Profile completion gate

Core (`src/core/Auth/`):
- `LoginForm`, `RegisterForm` - Presentational forms
- `validation.ts` - `buildRequiredFieldErrors` for required-field checks

## Login (`app/auth/login.tsx`)

- Fields: `username`, `password` (pre-filled username from register redirect via `?username=`)
- Client validation: both fields required (content keys `login.usernameRequired`, `login.passwordRequired`)
- API: `user$login` with trimmed username
- On success: `AuthSession.persistAuthToken`, `refreshCurrentUser`, `router.replace('/(tabs)')`
- Errors: generic `couldNotSignIn`; `account_banned` shows reason/until or permanent ban message
- `AuthPreferencesBar`: language/theme shortcuts on auth screens

## Register (`app/auth/register.tsx`)

- Fields: `username`, `email`, `password` (`passwordConfirm` sent equal to `password`)
- Client validation: `email`, `username`, `password` required
- API: `user$register`
- On success: clears stored auth token, redirects to `/auth/login?username=...`
- Server errors mapped to field errors (`username`, `email`, `password`) or form-level message

## Reset password (`app/auth/reset-password.tsx`)

- Without `uid`+`token`: `SendResetPasswordLink` (email flow)
- With `uid`+`token`: `ConfirmResetPassword` (set new password)
- Public route; no token required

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

Public routes:
- `/auth/login`, `/auth/register`, `/auth/reset-password`

Rules:
1. No stored token and not public -> replace `/auth/login`
2. Stored token but user fetch failed after retry -> clear token, redirect login if not public
3. Stored token + user loaded on auth route -> replace `/(tabs)`
4. Stored token + user loaded + incomplete profile -> replace `/auth/complete-profile` (except already there or public)
5. Profile complete on complete-profile route -> replace `/(tabs)`

Blocking overlay: non-auth routes while token unknown, missing, or user still loading/idle.

Retry: one `refreshCurrentUser` when token exists but user is `null` and status `idle`/`failed`/`fatal`.

## Profile completion guard

`src/components/AuthGate/profileCompletionGuard.ts`:
- `isProfileComplete` `false` -> force `/auth/complete-profile`
- `isProfileComplete` `true` on complete-profile -> `/(tabs)`

Uses `currentUser.isProfileComplete` from `DataBank` after `user$getCurrentUser` (or equivalent).

## Form validation summary

- Auth screens use `buildRequiredFieldErrors` (trim empty strings)
- Register additionally parses Django-style field error objects from API
- No password strength UI beyond server validation

## Related

- [06-authentication.md](../06-authentication.md) (client-wide auth + API headers)
- WebSocket ticket: `buildAuthenticatedWebSocketUrl` uses `AuthSession` token
