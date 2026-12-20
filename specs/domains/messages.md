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

## Attachments

Users can send images (JPEG, PNG, GIF, WebP) and PDFs in a message, with or without text.

- Picker: `pickChatFile.ts` - a hidden `<input type="file">` on web, `expo-image-picker` on devices
- Drag and drop (web only): `ChatDropZone/index.web.tsx` wraps the thread; native uses a pass-through `ChatDropZone/index.tsx`
- Client validation before sending: at most 10 MB and the allowed types; otherwise `chat.attachmentRejectedTitle` with `chat.attachmentTooLarge` or `chat.attachmentWrongType`
- Preview before sending: `ChatAttachmentPreview`; one file per message from the UI
- Sending: `messages$sendMessageWithFile` posts multipart `FormData` with the `files` field (`ChatComposer/buildAttachmentBody.ts`); text-only messages keep using `messages$sendMessage`
- Rendering: `ChatMessageAttachments` shows an image thumbnail or a file row for each `ChatFile` in `message.attachments` (`Chat/types.ts`); `normalizeMessage` keeps existing attachments when a socket event arrives without them
- On failure the composer restores the text and the file (`onRestore`) and shows `chat.sendFailed`

The server checks file content (magic bytes), stores files under random names, allows at most 3 files per message and refuses messages the sender may not send (blocked, messages turned off, banned or deleted recipient).

## Realtime integration

- Chat events emit conversation list patches
- `NotificationListener` emits `emitConversationListChange` on `newMessage` notifications
- See `specs/09-realtime.md` for socket URLs
