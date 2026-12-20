# WebSocket Client Protocol

Realtime features use browser/RN `WebSocket` with ticket-based auth. REST remains the source of truth for sending chat messages; sockets deliver pushes and list invalidation.

## Ticket flow and buildAuthenticatedWebSocketUrl

Implementation: `src/core/WebSocket/auth.ts`.

1. Read the DRF token from `AuthSession`.
2. `POST /api/users/ws-ticket/` via `callAPI('user$createWebSocketTicket', ...)` (not deduped; each connection needs a fresh ticket).
3. Receive `{ ticket, expiresAt }`.
4. Build URL: API base with `/api` stripped, `http` -> `ws` / `https` -> `wss`, append path and `?ticket=<encoded>`.

```typescript
const url = await buildAuthenticatedWebSocketUrl('/ws/notifications/');
const socket = new WebSocket(url);
```

Tickets are single-use on the backend. Opening two sockets requires two ticket requests.

## Socket paths

| Purpose | Path | Consumer |
|---------|------|----------|
| Per-conversation chat | `/ws/<conversationId>/messages/` | `useChatSocket` in `src/core/Chat/useChatSocket.ts` |
| User notifications | `/ws/notifications/` | `NotificationListener` in `src/core/Notifications/NotificationListener.tsx` |

`<conversationId>` is the string ID from the REST conversation resource.

## Incoming event types

Canonical shapes are defined in `src/api/socket/types.ts` (wire format uses snake_case; `SocketUtils.parseEventData` applies `DjangoTransform.from`).

### Chat socket (`/ws/.../messages/`)

| type | Fields | Client handling |
|------|--------|-----------------|
| connected | recent_messages (or recentMessages) | Merge into local message list |
| message | message | Upsert message; emit conversation list change |
| typing | user_id, state | Ignored (reserved) |
| ack | client_id, server_id, status, code | Ignored by the client (it sends over REST). For raw socket senders `status` is `accepted`, `rate_limited` or `rejected`; `code` explains a rejection (`messages_disabled`, `sender_banned`, `recipient_unavailable`, `invalid_content`, ...) |

`useChatSocket` also accepts camelCase `recentMessages` from the server for compatibility.

### Notification socket (`/ws/notifications/`)

| type | Fields | Client handling |
|------|--------|-----------------|
| connected | (none required) | Triggers notification drawer refresh |
| notification | notification, unread_count | Logs payload; emits notification change; if type is newMessage, refreshes conversation list |

### Malformed payloads

`SocketUtils.parseEventData` returns `{ type: 'malformed' }` when:

- `event.data` is not a string
- JSON parse fails

Chat and notification handlers catch parse errors, log them, and skip UI updates. No user-facing error is shown for malformed frames.

## Outgoing message shapes

The client does **not** send chat content over the WebSocket today. The server does accept `send_message` on the chat socket and applies the same rules as REST (participant, blocks, messages turned off, banned or deleted users, content limit of 5000 characters). Outbound chat from the client uses REST:

- `messages$startConversation` -- create thread
- `messages$sendMessage` -- post body to `/conversations/:id/messages/`
- `messages$sendMessageWithFile` -- same route with multipart `files` (see [domains/messages.md](../domains/messages.md))

`ChatComposer` may show optimistic temp messages locally before the REST response returns.

The protocol types include `typing` and `ack` for future client-to-server use; there is no `socket.send` in the chat path currently.

## Connection lifecycle (useChatSocket)

`useChatSocket({ conversationId, currentUserId, setMessages, enabled })`:

1. When `enabled` and `conversationId` are set, async `connect()` runs.
2. Fetches ticket URL, opens `WebSocket`, stores ref for cleanup.
3. `onopen` -> `isConnected = true`.
4. `onmessage` -> parse, normalize, update messages or ignore typing/ack.
5. `onerror` / `onclose` -> log; `isConnected = false`.
6. Effect cleanup: set `isActive = false`, close socket, clear ref.

Re-runs when `conversationId`, `currentUserId`, `enabled`, or `setMessages` identity changes.

`NotificationListener` follows the same pattern at the root layout level, keyed on `currentUser.id`, and stays open for the whole authenticated session.

## Local development requirements

Backend must have `ENABLE_REALTIME=true` and Redis running. See RecoMedAPI docs. If the socket fails immediately, verify ticket endpoint returns 200 and that the conversation ID exists.
