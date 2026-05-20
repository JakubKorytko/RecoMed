# Messages

**Backend:** Refer to **RecoMedAPI** docs. WebSockets: [api/websockets.md](../api/websockets.md)

Routes:
- `app/(tabs)/messages.tsx` - Conversation list (+ wide split view)
- `app/messages/[id].tsx` - Chat thread (compact navigation)

Core: `src/core/Messages/`, `Chat/`

## Messages tab (`useMessagesScreen`)

API:
- `messages$getConversations`
- `user$getAllPhysicians` (for new message picker)

Search params (`/(tabs)/messages`):
- `chatId` - selected conversation (wide layout)
- `compose=1|true` - opens `NewMessageModal` on load

Header subtitle:
- `unreadCount > 0` -> `chat.messages.unreadCount`
- else -> `chat.messages.allCaughtUp`

Unread badge: sum of `conversation.unreadCount` on display list

## Conversation list

- `ConversationsView` / Messages Compact list
- Pull-to-refresh refetches conversations + physicians
- `useRevalidateOnFocus` on `/messages`, `/(tabs)/messages`
- Search filters conversations client-side

## `applyConversationListPatch`

`src/core/Messages/applyConversationListPatch.ts`

Optimistic update when Chat socket emits conversation list change:
- Finds conversation by id, merges `lastMessage`
- `unreadCount` from patch or computed: increment if new message from other user and not active chat; zero if active
- Re-sorts by `updatedAt` descending, moves updated conv to top

Subscribed via `subscribeToConversationListChanges` in `useMessagesScreen` (200ms debounced revalidate).

## Navigation to chat

Compact:
- `openConversation` -> `router.push(/messages/:conversationId)`

Wide:
- `replaceMessagesParams({ chatId })` keeps list mounted; `ChatThread` embedded in right pane
- `onWideBack` clears `chatId` and `compose` params

Start new chat:
- `messages$startConversation` { `userId` }
- Invalidates conversations cache, opens returned conversation id

## New message modal

`NewMessageModal` (shared with Community patterns):
- FAB on compact messages tab
- `compose=1` deep link
- Lists physicians; `onSelect` -> `startConversationWithPhysician`

## Chat thread (`app/messages/[id].tsx`)

`ChatThread` component:
- `conversationId` from route param
- `useChatSocket` for realtime messages
- `ChatMessages`, `ChatComposer`
- Back: `router.back()` or replace `/(tabs)/messages` if no history

Wide `MessagesWide`:
- Left: conversations + `OnlinePhysicians` + search
- Right: `ChatThread` when `chatId` set

## Realtime integration

- Chat events emit conversation list patches
- `NotificationListener` emits `emitConversationListChange` on `newMessage` notifications
- See `specs/09-realtime.md` for socket URLs
