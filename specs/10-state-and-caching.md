# State and Caching

The app separates **who is logged in** (DataBank), **screen data** (`useAPI`), **mutations** (`callAPI`), **session cache**, and **local UI state** (search boxes, composer text, optimistic overlays).

## DataBank (current user)

Single source for `currentUser` / `currentUserStatus` / `refreshCurrentUser` via `useAPI('user$getCurrentUser')`. AuthGate and realtime listeners depend on it. See [06-authentication.md](06-authentication.md).

## useAPI

Declarative fetch on mount and when params change.

- Status symbols: `loading`, `success`, `failed`, `fatal`, `offline`, plus refined states (`blocked`, `caseDeleted`, …) from [api/api-client.md](api/api-client.md).
- **`revalidate()`** - silent refresh (preferred after tab focus).
- **`refresh()`** - shows loading again.
- **`weak: true`** - wait until route params exist before calling API.
- **`placeholder`** - skeleton data while loading.

## callAPI

Imperative calls for mutations and auth. Respects dev **forced offline**. Successful results can populate session cache. Dedupes identical in-flight calls briefly (except `user$createWebSocketTicket`).

## Session cache and invalidation

In-memory cache keyed by API method + params. Domain helpers invalidate lists after mutations (e.g. after new case, invalidate case lists). **Logout clears cache.** Details in `src/api/cache/` - no need to duplicate key lists in this spec.

## Navigation preserve (`keepFetchedData`)

When navigating with `useAppRouter({ keepFetchedData: true })` or a method name list, mounted `useAPI` data can be snapshotted so the next screen does not flash empty. Used for messages wide layout and notifications drawer. Implementation: `fetchedDataPreserve` helper.

## useRevalidateOnFocus

Refetches selected APIs when the user returns to a route (e.g. messages tab). Skips one cycle if preserve just ran.

## Local UI state vs server state

| Server-owned | Client-only |
|--------------|-------------|
| Cases, messages, notifications via API | Search filters, modal open, composer draft text |
| Cached in APISessionCache for the session | `patchedConversations` overlay on messages list |

Realtime **event buses** (conversation-list-change, notification-change) trigger revalidate or small patches without replacing the whole model. See [09-realtime.md](09-realtime.md).

## Optimistic updates

No global framework. Patterns are per feature:

- **Chat:** temp message when socket down; socket or REST confirms.
- **Conversation list:** `applyConversationListPatch` updates last message / unread before debounced revalidate.

## Global UI state (pointers only)

Modals, theme, language, notifications drawer, and dev flags are **not** server state. See:

- [15-content-i18n.md](15-content-i18n.md) - language
- [16-storage-and-persistence.md](16-storage-and-persistence.md) - persisted preferences
- [11-layout-and-theming.md](11-layout-and-theming.md) - theme
- [14-observability.md](14-observability.md) - DevSettings / forced offline

Feature-scoped React contexts (new case form, reply scroll registry) belong in the relevant [domains/](domains/) spec.
