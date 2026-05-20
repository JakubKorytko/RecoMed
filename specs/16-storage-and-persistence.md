# Storage and local persistence

The app persists a small set of **client-only** values between sessions. This is not a full offline database; it covers auth token, preferences, and draft form data.

## Module layout

| File | Platform |
|------|----------|
| `src/Storage/keys.ts` | Key names and typed value shapes |
| `src/Storage/index.ts` | Web: `localStorage` (async API for parity) |
| `src/Storage/index.native.ts` | iOS/Android: `expo-secure-store` for sensitive values |

Metro resolves `@src/Storage` to the correct implementation per platform.

## Storage keys

| Key constant | Storage key string | Type | Written by | Purpose |
|--------------|-------------------|------|------------|---------|
| `authToken` | `auth_token` | string | Login/register transforms, cleared on logout | DRF `Authorization: Token` |
| `language` | `language` | `en` \| `pl` | `ContentContext.changeLanguage` | UI locale |
| `themeMode` | `themeMode` | light \| dark \| system | `ThemeContext` | Theme preference |
| `caseDraft` | `case_draft` | JSON string | New case form persistence | Unsubmitted case draft |

No other keys are defined in `keys.ts` today. Do not store large blobs or secrets beyond the auth token without reviewing platform limits.

## Auth token

- **Read:** `AuthSession.getAuthToken()`, `bindRoutes` (every API request), `AuthGate`, upload XHR.
- **Write:** `AuthSession.persistAuthToken` after successful login/register.
- **Clear:** Logout, auth failure in `AuthGate`, account security flows that call `clearAuthAndGoLogin`.

On native, the token uses **secure storage**; on web it uses **localStorage** (same key name). Treat web as less hardened for XSS risk - see [13-security.md](13-security.md).

## Case draft

`useNewCasePersistence` (new case flow):

- Serializes form state (excluding heavy `uploadedImages` binary data) to `case_draft`.
- Restores on return to `/case/new`.
- Cleared after successful submit via `Storage.removeItem(caseDraft)`.

Drafts are per-device; they are not synced to the server until the case is created.

## What is not persisted locally

- Conversation/message history (server + in-memory cache only).
- Feed/case lists (`useAPI` session cache is in-memory for the app session).
- Notification read state (server is source of truth).

## Session cache vs Storage

| Mechanism | Lifetime | Location |
|-----------|----------|----------|
| **Storage** | Survives app restart | Disk (secure store / localStorage) |
| **APISessionCache** | Current process | Memory (`src/api/cache`) |
| **DataPreserve** | Navigation trick | In-memory preserve flags |

See [10-state-and-caching.md](10-state-and-caching.md) for API caching.

## Related specs

- [06-authentication.md](06-authentication.md) - token lifecycle
- [15-content-i18n.md](15-content-i18n.md) - language key
- [domains/cases.md](domains/cases.md) - case draft behavior
