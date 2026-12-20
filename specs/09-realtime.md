# Realtime

The client maintains two authenticated WebSocket connections while the user is logged in: one per open chat thread, and one global notification feed. Both use the same ticket-based auth and URL construction. See also [api/websockets.md](api/websockets.md).

## WebSocket use cases

Chat messages
  When a conversation is open, `useChatSocket` connects to the per-conversation message stream. Incoming events update the in-memory message list and can patch the conversation list (last message preview, unread counts).

Notification push
  `NotificationListener` mounts at the root layout and connects to `/ws/notifications/` for the signed-in user. On `notification` or `connected` events it emits notification-change events so lists and badges revalidate via REST. `newMessage` notifications also emit conversation-list-change so the Messages tab stays in sync.

## URL construction from apiUrl

`src/core/WebSocket/auth.ts` derives the socket base from `values.apiUrl` (resolved from `EXPO_PUBLIC_API_BASE_URL` and platform fallbacks in `src/utils/resolveApiUrl.ts`):

  1. Strip a trailing `/api` or `/api/` segment.
  2. Replace `http:` with `ws:` and `https:` with `wss:`.
  3. Append the socket path (e.g. `/ws/{conversationId}/messages/`).

`buildAuthenticatedWebSocketUrl(path)` calls `createWebSocketTicket()`, then appends `?ticket=...` (or `&ticket=...` if the URL already has query params).

Example: `apiUrl` `http://127.0.0.1:8000/api` and path `/ws/notifications/` becomes `ws://127.0.0.1:8000/ws/notifications/?ticket=...`

## Ticket-based auth

Sockets do not send the `Token` header. Instead:

  1. `AuthSession.getAuthToken()` reads the stored auth token.
  2. `callAPI('user$createWebSocketTicket', ...)` POSTs to `/users/ws-ticket/` with normal REST auth.
  3. The returned ticket is a one-time credential passed as a query parameter.

`user$createWebSocketTicket` is excluded from `callAPI` request deduplication (`CALL_API_NO_DEDUPE`) because each socket needs a fresh ticket.

## useChatSocket

Location: `src/core/Chat/useChatSocket.ts`. Used from `ChatThread` when `conversation?.id` is set.

Behavior:
  - Opens WebSocket to `/ws/{conversationId}/messages/` via `buildAuthenticatedWebSocketUrl`.
  - Tracks `isConnected` for optimistic send fallback (see `ChatThread` `handleSend`).
  - On `connected`: merges `recentMessages` (or `recent_messages`) into local state via `upsertMessages`.
  - On `message`: upserts one message and `emitConversationListChange` with `lastMessage` patch.
  - `typing` and `ack` events are accepted but not surfaced in UI yet (the client sends messages over REST, so there is nothing to acknowledge).
  - Cleanup on unmount or when `conversationId` / `enabled` changes: closes socket and clears ref.

Payload normalization accepts both camelCase and snake_case for `connected.recentMessages` before merge.

## NotificationListener

Location: `src/core/Notifications/NotificationListener.tsx`. Rendered in `app/_layout.tsx` inside the authenticated shell.

Behavior:
  - Connects only when `currentUser` is loaded (`APIStatus.success`).
  - Subscribes to `/ws/notifications/`.
  - On type `notification`: logs payload, `emitNotificationChange({ source: 'socket' })`; if `notification.type === 'newMessage'`, also `emitConversationListChange()`.
  - On type `connected`: `emitNotificationChange` to trigger initial/refreshed list fetch.
  - Renders `null` (no UI).

Subscribers (Header badge, `NotificationsContent`) call `useAPI` refresh when notification events fire.

## Event parsing (SocketUtils, DjangoTransform)

`src/api/socket/index.ts` exports `SocketUtils.parseEventData`:

  1. Require string frame data; otherwise return `{ type: 'malformed' }`.
  2. JSONParse the string.
  3. `DjangoTransform.from(socketData)` to convert snake_case keys to camelCase for TypeScript models.

Typed payloads live in `src/api/socket/types.ts` (`message`, `typing`, `connected`, `ack`, `notification`, `malformed`). Chat code additionally normalizes `connected`/`message` shapes in `useChatSocket` (`normalizeChatSocketPayload`) for backend field aliases.

REST/WS message bodies may disagree on casing; `src/core/Chat/helpers.ts` `normalizeMessage` unifies `createdAt`, `senderId`, `isOwn` before render.

## Reconnect and REST fallback

Automatic reconnect: There is no explicit reconnect loop. Changing `conversationId` or remounting the effect opens a new connection. `onclose` only sets `isConnected` false.

Chat without socket: `ChatThread` sets `useOptimisticFallback = !isChatSocketConnected`. While disconnected, sends add a temporary message (negative id) to the list immediately; on REST success the temp row is replaced or removed. When the socket is connected, new messages rely on the socket (or subsequent REST fetch) without showing the temp row first.

Conversation list: `useMessagesScreen` debounces `revalidateConversations` (200ms) on conversation-list-change events from chat socket or notification socket. Pull-to-refresh still calls `refetchConversations` explicitly.

Notifications: No WebSocket polling fallback; socket events trigger REST refresh. Users can pull-to-refresh on the notifications screen.

Message history: `useChatThreadResources` loads messages via `useAPI('messages$getMessages')` and revalidates after navigation preserve (`DataPreserve.shouldSuppressMountRefetch`).

## In-app event buses

`src/core/Chat/events.ts`
  `emitConversationListChange(patch?)` / `subscribeToConversationListChanges` - used by chat socket, composer send, mark-as-read, `NotificationListener`.

`src/core/Notifications/events.ts`
  `emitNotificationChange(event)` / `subscribeToNotificationChanges` - used by `NotificationListener`; subscribers refetch notification APIs.

## Related documentation

- [api/websockets.md](api/websockets.md) - protocol-level detail for client socket helpers.
- Refer to **RecoMedAPI** docs for server-side channels and ticket validation.
