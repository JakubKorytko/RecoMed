# Authentication

Client auth follows **Django REST Framework token** authentication against RecoMedAPI. Server-side behavior: refer to **RecoMedAPI** docs.

## Flows

| Flow | Route | API method |
|------|-------|------------|
| **Login** | `/auth/login` | `user$login` |
| **Register** | `/auth/register` | `user$register` |
| **Reset password** | `/auth/reset-password` | `user$resetPasswordRequest`, `user$resetPasswordConfirm` |
| **Complete profile** | `/auth/complete-profile` | `user$completeProfile`, `user$profileStatus` |
| **Logout** | Settings / account security | `user$logout` |
| **Change password** | `settings/account-security` | `user$changePassword` |
| **Delete account** | Account security | `user$deleteAccount` |

### Login / register

1. User submits credentials on screen in `app/auth/login.tsx` or `register.tsx`.
2. `callAPI('user$login' | 'user$register', { body })`.
3. On success, response includes `{ user, token }`.
4. Endpoint transforms call `AuthSession.persistAuthToken(token)`.
5. Login screen also persists token and calls `refreshCurrentUser()`, then `router.replace('/(tabs)')`.
6. **AuthGate** may still redirect to `/auth/complete-profile` if `user.isProfileComplete === false`.

### Reset password

Public routes (no token required). Confirm step uses token from email link params (handled on reset-password screen).

### Profile completion gate

`getProfileCompletionRedirect` (`src/components/AuthGate/profileCompletionGuard.ts`):

- Incomplete profile + protected route -> force `/auth/complete-profile`.
- Complete profile on completion route -> `/(tabs)`.

Fields required by backend are reflected in complete-profile form and `user$profileStatus` (`missingFields`).

## Token persistence

Login/register persist the DRF token via **AuthSession** into **Storage** (`auth_token`). Platform behavior (secure store vs web): [16-storage-and-persistence.md](16-storage-and-persistence.md).

REST requests attach `Authorization: Token <key>` automatically ([api/api-client.md](api/api-client.md)).

## AuthGate behavior

```mermaid
flowchart TD
  Start[Load token from Storage] --> HasToken{Token?}
  HasToken -->|No| Public{Public route?}
  Public -->|No| Login["replace /auth/login"]
  Public -->|Yes| Render
  HasToken -->|Yes| FetchUser[refreshCurrentUser if needed]
  FetchUser --> UserOK{User loaded?}
  UserOK -->|Failed after retry| Clear["clear token -> login"]
  UserOK -->|Success on auth route| Tabs["replace /(tabs)"]
  UserOK -->|Success incomplete profile| Complete["replace /auth/complete-profile"]
  UserOK -->|Loading| Block[Full-screen blocker]
  UserOK -->|Success| Render
```

**Public routes**: `/auth/login`, `/auth/register`, `/auth/reset-password`.

## Logout and session invalidation

`user$logout` wrapper:

1. POST `/users/logout/`
2. `AuthSession.clearAuthToken()`
3. `APISessionCache.clearSessionCache()`

Invalid or expired token: failed `user$getCurrentUser` after retry clears token and sends user to login.

## WebSocket ticket flow

Short-lived ticket from `user$createWebSocketTicket`, then `?ticket=` on the socket URL. Details: [api/websockets.md](api/websockets.md).

## Error handling

| Case | Client behavior |
|------|-----------------|
| **Invalid credentials** | Form error from API payload; generic "could not sign in" fallback |
| **Banned account** | `code === 'account_banned'` with `ban` object; localized permanent vs until-date messages |
| **Network / offline** | `APIStatus.offline` or `fatal` from `callAPI` |
| **401 on protected route** | AuthGate retry then logout path |

Banned users may still have UI fields on `User` (`isBannedPermanently`, `bannedUntil`, etc.) when partially loaded; login blocks new sessions.

## Related specs

- [07-authorization.md](07-authorization.md) - roles after auth
- [09-realtime.md](09-realtime.md) - WebSocket usage
- [domains/auth.md](domains/auth.md) - screen-level detail
