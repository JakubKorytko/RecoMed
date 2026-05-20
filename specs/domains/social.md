# Social relationships (follow and block)

Physicians can **follow** peers and **block** users they do not want to interact with. The server enforces limits (messaging, visibility); the client provides profile actions and a blocked-users list.

## Follow

**Where:** [Physician profile](physicians.md) (`/physicians/[id]`), gated by `betaExtendedProfile` for some extended profile surfaces.

**API:** `user$toggleFollow` - `POST /users/:userId/toggle_follow/`

**Client behavior:**

- `isFollowing` when `physician.followers` includes the current user id (from `user$getUserById`).
- Toggle updates optimistic `followOverride` in header UI after success.
- Cannot follow yourself (`isOwnProfile` hides actions).

**Purpose:** Social graph for feed/community context; follower counts on profile.

## Block

**Where:**

- Physician profile - block/unblock in header or more menu (`usePhysicianProfileActions`).
- **Settings:** `app/settings/blocked-users.tsx` - list and unblock.

**API:**

| Method | Endpoint | Effect |
|--------|----------|--------|
| `user$blockUser` | `POST /users/:userId/block_user/` | Block target |
| `user$unblockUser` | `DELETE /users/:userId/block_user/` | Unblock target |
| `user$getBlockedUsers` | `GET /users/blocked_users/` | List blocked users |

**Client behavior:**

- Blocked list loaded on profile screen to set `isBlocked`.
- Block shows confirmation modal; may navigate away after block.
- Unblock from profile or blocked-users settings; refreshes list.
- **Cannot block** admin/moderator accounts from physician UI (guards in actions).
- Blocked users: messaging shows cannot-message modal (`physician.blockUser.cannotMessage`).

**Server:** Backend rejects disallowed interactions when either party has blocked the other; client mirrors for UX only.

## Ban vs block

| | Block (user-initiated) | Ban (moderation) |
|--|------------------------|------------------|
| Who | Any user blocks another | Admin/moderator via moderation tools |
| API | `block_user` | `user$banUser` / `user$unbanUser` |
| Profile UI | Block button | Ban controls on profile (staff only) |
| Account | Target can still log in unless also banned | Login may return `account_banned` |

See [moderation.md](moderation.md) and backend user domain spec for ban workflows.

## Report user

Profile more menu includes **Report user** - currently shows a coming-soon modal. Formal reports use [moderation](moderation.md) (`reports$…`) from content screens elsewhere.

## Related routes

| Route | Feature |
|-------|---------|
| `/physicians/[id]` | Follow, block, message, ban (staff) |
| `/settings/blocked-users` | Manage blocked list |
| `/settings/edit-profile` | Own profile (no self-block) |

## Server-side behavior

Refer to **RecoMedAPI** docs for follow, block, and ban behavior on `User`.
