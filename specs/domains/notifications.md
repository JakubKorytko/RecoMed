# Notifications

**Backend:** Refer to **RecoMedAPI** docs.

Routes:
- `app/settings/notifications.tsx` - Full-page list
- Header bell -> same content or drawer (wide)

Core: `src/core/Notifications/`
- `NotificationsContent` - List UI
- `NotificationsDrawer` - Wide slide-over panel
- `NotificationListener` - WebSocket subscriber (mounted in `app/_layout.tsx`)
- `NotificationItem`, `UnreadBanner`, `events.ts`, `route.ts`

Context: `NotificationsDrawerProvider` (open/close from Header)

## Notifications settings screen

`NotificationsContent`:
- `useAPI` `notifications$getNotifications`
- Pull-to-refresh refetch
- `subscribeToNotificationChanges` -> refetch on socket/local events

Per-item press:
1. `notifications$markAsRead`
2. Optimistic `isRead` in local state
3. `emitNotificationChange({ source: 'read' })`
4. `getNotificationRoute(notification)` -> `router.push` if mapped

Mark all: `notifications$markAllAsRead` + emit read-all

`UnreadBanner` when `countUnreadNotifications > 0`

`embedded` prop: drawer mode hides full Header, shows close button

## NotificationsDrawer

Wide layout only (returns `null` on compact):
- Animated slide panel from right (~36% viewport width)
- Backdrop press closes
- Embeds `NotificationsContent` with `embedded=true`

Opened from Header notification icon when `isWide`.

## `NotificationListener` WebSocket

Connects when `currentUser` loaded:
- `buildAuthenticatedWebSocketUrl('/ws/notifications/')`
- Token via `AuthSession`

Events:
- type `notification` -> `emitNotificationChange`; if type `newMessage` also `emitConversationListChange`
- type `connected` -> `emitNotificationChange`

Cleanup on user logout or unmount closes socket.

## Mark read interactions

- Single tap marks read before navigation
- Mark all read button in content header
- Local state sync; API is source of truth on refresh

## Routing from notifications

`getNotificationRoute` maps notification types to app paths (cases, discussions, messages, etc.) - see `Notifications/route.ts`.

## Profile tab note

Profile menu notifications toggle is UI-only (modal); does not call push permission APIs.
Real inbox is `settings/notifications` and the drawer.
