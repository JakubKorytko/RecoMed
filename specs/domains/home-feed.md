# Home and Feed

Route: `app/(tabs)/index.tsx`

Core: `src/core/Home/`
- `useHomeData.ts` - Data fetching and navigation handlers
- `Compact.tsx`, `Wide.tsx` - Responsive layouts
- `ActivityFeed`, `WelcomeBanner`, `QuickStats`, `QuickActions` - UI sections
- `types.ts` - `HomeData`, `HomeWidePanel`

## Screen structure

- Header with `home.title` / `home.subtitle`
- `isWide` from `useResponsiveLayout` -> `HomeWide` or `HomeCompact`
- All state from `useHomeData()`

## `useHomeData`

API hooks:
- `feed$getFeed` (placeholder `[]`) - activity feed items
- `stats$getCommunityStats` - `totalPhysicians`, `activeToday`, `totalCases`, `totalDiscussions`

Revalidation: `useRevalidateOnFocus` on `['/', '/(tabs)']`

Pull-to-refresh: `refetchFeedData` + `refetchStats`

User context:
- `currentUser`, `currentUserStatus` from `DataBank`
- `userCanCreateCase` via `canCreateMedicalCase(role)`

Navigation handlers:
- `handleCasePress` -> `/case/:id`
- `handleDiscussionPress` -> `/discussion/:id`
- `goToNewCase` -> `/case/new`
- `goToNewDiscussion` -> `/discussion/new`
- `openCommunity` -> `/(tabs)/community`
- `openDrugLookup` -> `/tools/drug-lookup` (compact) or wide panel (wide)

## Wide layout panels (`HomeWidePanel`)

Query param `?tool=` on `/(tabs)`:
- `drug-lookup` -> `drugLookup` panel (embedded `DrugLookupPanel`)
- `interaction-checker` -> `interactionChecker` panel (embedded `InteractionCheckerPanel`)
- default -> feed

`setWideTool` updates panel and `router.replace` with `tool` param (`keepFetchedData`).
On narrow layout, `tool` param is ignored; panel resets to feed.

## Compact layout (`HomeCompact`)

Vertical `ScrollView` with `RefreshControl`:
1. `WelcomeBanner` (user + `communityStats`) when user loaded
2. `QuickStats` (community stats cards)
3. `QuickActions` - new case (if allowed), new discussion, drug lookup
4. `ActivityFeed` - feed items filtered to type `case` | `discussion`; See all -> community

## Wide layout (`HomeWide`)

Two-column: left column has welcome, stats, quick actions, activity feed; right column
shows feed default or embedded drug/interaction tools with back-to-feed control.

## Activity feed

Feed items from API; cases and discussions tappable. Empty/loading via `ApiStatusView`.

## Quick actions

- New case: gated by `userCanCreateCase` (role capability)
- New discussion: always available when user present
- Drug lookup: routes or wide panel per layout
