# Physicians

Routes:
- `app/physicians/all.tsx` - Searchable directory
- `app/physicians/[id].tsx` - Profile

Core: `src/core/PhysiciansAll/`, `PhysicianProfile/`

## All physicians (app/physicians/all.tsx)

PhysiciansAllProvider context drives:
- SearchSection - query to `user$searchPhysicians` (weak, debounced in context)
- OnlineStatus filter
- FilterChips (specialization, etc.)
- SortOptions
- PhysiciansList results

Layout: PhysiciansAllLayout with sidebar (filters) + main list.
Opened from Community "view all" action.

API: `user$getAllPhysicians` or search endpoint via context.

## Physician profile (app/physicians/[id].tsx)

API:
- `user$getUserById`
- `stats$getUserStats`
- `cases$getAllCases`, `discussions$getAllDiscussions` (client-filtered by author id)
- `user$getBlockedUsers`

Tabs: `cases` | `discussions` (`PhysicianTab`)
- Lists filtered from global caches by `author.id`

Header area (PhysicianProfileHeader):
- Avatar, name, specialization color, stats
- Follow button: `user$toggleFollow`, `followOverride` local state
- Message: `usePhysicianProfileActions` -> start conversation or messages route
- Block/unblock: `user$blockUser` / `user$unblockUser` (not for admin/moderator targets)
- Report -> `ReportModal`
- Ban (staff): `user$banUser` / `user$unbanUser` with duration modal (admin/moderator only, `canBanUsers`)
- More menu when `shouldShowPhysicianProfileMoreMenu()`

Follow, block, message, and ban flows are documented in **[social.md](social.md)** (API names and UX rules).

Layouts: `PhysicianProfile` Compact/Wide via `ScreenContent`.

Not found: `PhysicianProfileNotFound` when API success but no user.

## Related navigation

- From Community active physicians, Messages modal, case/discussion authors
- Case and discussion cards typically link to `/physicians/:authorId`
