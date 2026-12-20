# Moderation

**Backend:** Refer to **RecoMedAPI** docs · `/api/reports/`

Route: `app/admin/moderation.tsx`

Core: `src/core/Moderation/`
- `OpenReports` - Reviewer queue
- `UserManagementPanel` - Search users, ban, roles
- `ModerationHistories` - Reviewer history + `RemovalHistory`
- `VerificationRequests` - queue of physician verification requests (see [verification.md](verification.md))
- `Wide.tsx`, `Compact.tsx` layouts
- `shared.types` - `BanDuration`, `ReportTarget`

Access (`src/utils/moderationAccess.ts`):
- `canAccessModerationPanel`: `admin` | `moderator` | `support_staff`
- `canManageRoles`: `admin` only
- `canBanUsers`: `admin` | `moderator`

Screen gate: non-reviewers see unauthorized message with back header.

Entry: Profile menu "Moderation panel" when `canAccessModerationPanel`.

## Open reports

`OpenReports` component:
- `reports$getReviewerQueue`
- `resolveReport` -> `reports$resolveReport` with `action`, `reason`, `category`, optional ban duration
- Per-report `reason`/`category`/`duration` state maps
- `canBan` enables ban-on-resolve options

## User management

`UserManagementPanel` (right column when `canAccessRightColumn`):
- Search: `user$searchPhysicians` with `userSearchQuery` (weak API)
- `banUser` from screen: `user$banUser` durations `1w`, `2w`, `1m`, `3m`, `permanent`
- Role changes when `canManageRoles` (`admin`): success or failure banner under the panel title, and the Role Change History list reloads after a successful change
- `busyBanTargetId` prevents double-submit

## Verification requests

`VerificationRequests` (`src/core/Moderation/VerificationRequests/`):
- Queue from `user$getVerificationRequests`: user, institution, credentials, license number, note, submitted date
- Approve or reject per request with `user$reviewVerification`; a reject needs a reason
- The request sends the `submittedAt` it displayed; a 409 (the request changed) shows `verification.moderation.reviewFailed` and reloads the queue
- The server accepts these requests from moderators and admins only; support staff who can open the panel are refused

## Removal history

`ModerationHistories` includes `RemovalHistory`:
- `reports$getReviewerHistory` on screen (`historyReports`)
- `user$getBanHistory` (`banEvents`)
- Displays resolved reports and ban audit entries

## Role-gated layout

Compact stack: `OpenReports`, `UserManagement` (if allowed), `Histories`

Wide: multi-column; `OpenReports` primary, user tools right column

## In-context moderation

Outside admin route:
- `ReportModal` on case detail, discussion detail, physician profile
- `enableModerationActions` when `admin` or `moderator`
- Physician profile ban flow (`user$banUser`) for `canBanUsers`
- Case header actions may include staff tools via `useCaseHeaderActions`

`ReportTarget` types: `case`, `comment`, `discussion`, `reply`, `profile`, etc.

## APIs

- `reports$getReviewerQueue`
- `reports$getReviewerHistory`
- `reports$resolveReport`
- `user$searchPhysicians`
- `user$banUser`, `user$unbanUser`
- `user$getBanHistory`
