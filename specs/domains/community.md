# Community

Route: `app/(tabs)/community.tsx`

Core: `src/core/Community/`
- `useCommunityScreen.ts`
- `Compact.tsx`, `Wide.tsx`
- `CommunityDiscussions`, `ActivePhysiciansSection`, `OnlinePhysicians`
- `NewMessageModal` (also used from Messages tab)
- `ConversationsView` (messages wide sidebar)

## Purpose vs Messages tab

Community tab:
- Browse discussions by category
- Discover physicians (active/online sections)
- Start discussions
- Entry to all physicians list

Messages tab:
- Private 1:1 conversations
- Unread counts and chat threads
- FAB / compose for new direct message

Overlap: `NewMessageModal` and `OnlinePhysicians` patterns appear in both community
and messages wide layouts. Community focuses on public discussions; Messages on inbox.

## `useCommunityScreen`

API:
- `discussions$getAllDiscussions`
- `user$getAllPhysicians`

State:
- `activeTab`: `DiscussionCategoryFilter` (`all` + category keys from content)
- `searchQuery` filters discussions client-side
- `refreshing` + `onRefresh` refetches both endpoints

Tabs: counts per category from discussions list

Navigation:
- `handlePhysicianPress` -> `/physicians/:id`
- `openAllPhysicians` -> `/physicians/all`
- `openNewDiscussion` -> `/discussion/new`

`ActivePhysicians` is always shown; online dots respect each user's `showOnlineStatus` (see [privacy-and-sessions.md](privacy-and-sessions.md))

Revalidate on focus: `/community`, `/(tabs)/community`

## Compact layout

- `SearchBar`
- `ActivePhysiciansSection` - horizontal physicians with online status
- `TabBar` for discussion categories
- `CommunityDiscussions` list
- Button to view all physicians
- FAB or button for new discussion

## Wide layout

Split or stacked sections: discussions main column, physicians sidebar,
similar actions with wider spacing.

## Online physicians

`OnlinePhysicians` (`src/core/Community/OnlinePhysicians`):
- Filters physicians where `isOnline`
- Horizontal avatar scroll
- Hidden when no one online

`ActivePhysiciansSection`: richer cards with specialty, message action (routes to messages compose or physician profile depending on implementation in section).

## New message modal

`src/core/Community/NewMessageModal`:
- Physician picker list
- `onSelectPhysician` used from Messages screen to start conversation
- Not the primary action on Community tab (discussions FAB is)
