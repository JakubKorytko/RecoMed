# Privacy Settings and Active Sessions

**Backend:** Refer to **RecoMedAPI** docs. Endpoints `/api/users/privacy/` and `/api/users/active_sessions/`.

Route: `app/settings/privacy-security.tsx`

Core: `src/core/PrivacySecurity/` (`Content.tsx`, `SecuritySettings`, `usePrivacySecuritySettings.ts`)

## Privacy toggles

API: `user$getPrivacy` (GET), `user$updatePrivacy` (PATCH, partial body).

`PrivacySettings`:
- `showOnlineStatus` - when off, the user appears offline to everyone
- `allowMessages` - when off, nobody can start or continue a conversation with the user

Behavior:
- Toggles apply optimistically and are saved with PATCH; values persist across reloads.
- On PATCH failure the toggle rolls back and a modal (`chat.actionFailedTitle` / `chat.actionFailedMessage`) is shown.
- Starting a chat with a user who turned messages off returns `403` with code `messages_disabled`; the client shows "Messages are turned off". The same rule is enforced for REST sends and over the chat socket.

## Active sessions

API: `user$getActiveSessions` (GET) returns `ActiveSession[]`: `id`, `device` (for example "Chrome on Windows"), `location`, `time`, `isCurrentSession`.

- Rows are device sessions the backend records from authenticated requests (throttled), grouped by a device label parsed from the User-Agent.
- `isCurrentSession` is a match on the device label, so two browsers with the same label are both marked current.
- Signing out removes every session row of the user. Deleting the account does the same.
- Online status for other users is computed from the same table (recent activity within 15 minutes) and respects `showOnlineStatus`.

## Related

- Messages and blocking: [messages.md](messages.md), [social.md](social.md)
- Legal copy for these settings: `src/content/*/privacyAndPolicy.ts`
