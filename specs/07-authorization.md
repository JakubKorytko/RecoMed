# Authorization

**Important:** All rules below are mirrored in the client for UX only. RecoMedAPI enforces permissions on every endpoint; never rely on hidden UI alone for security.

## Roles (`values.ts` / `User.role`)

| Role | In `values.roles` | In `managerRoles` |
|------|-------------------|-------------------|
| `physician` | Yes | Yes |
| `specialist` | Yes | Yes |
| `resident` | Yes | Yes |
| `admin` | Yes | Yes |
| `moderator` | Yes | No |
| `support_staff` | Yes | No |

**Manager roles** (`values.managerRoles`): physician, specialist, resident, admin - used for recommendation workflows and case management eligibility.

## Client guard helpers

| Helper | File | Rule |
|--------|------|------|
| `canAccessModerationPanel` | `src/utils/moderationAccess.ts` | admin, moderator, support_staff |
| `canManageRoles` | same | admin only |
| `canBanUsers` | same | admin, moderator |
| `canCreateMedicalCase` | `src/utils/userCapabilities.ts` | physician, specialist, resident, admin |
| `hasBaseRecommendationRole` | `src/core/CaseDetail/recommendationAccess.ts` | member of `managerRoles` |
| `isRecommendationManager` | same | manager role + (admin OR owner OR assignee OR contributor on case) |
| `isRecommendationApprover` | same | manager role + (admin OR owner OR assignee) |

## Feature flags

Deployment flags (`EXPO_PUBLIC_REGISTRATION_ENABLED`, `EXPO_PUBLIC_PASSWORD_RESET_ENABLED`, `EXPO_PUBLIC_DEMO`) are parsed in `src/utils/featureFlags.ts`.

Flags hide UI; they do not grant server permissions.

There are no beta feature flags: online indicators, verification, saved posts, drug categories, privacy settings and chat attachments are always on.

## Verification and privacy

- Submitting a verification request: any signed-in user whose state is `none` or `rejected`
- Reviewing requests: moderators and admins; nobody reviews their own request
- Other users see a person's verification **status** only, never the submitted details
- `showOnlineStatus` and `allowMessages` are the user's own settings; the server enforces them (see [domains/privacy-and-sessions.md](domains/privacy-and-sessions.md))
- A moderator cannot ban an admin, another moderator or themselves; ban reason and category are visible to the banned user and staff only

## Blocked users

- Route: `settings/blocked-users`
- API: `user$getBlockedUsers`, `user$blockUser`, `user$unblockUser`
- Blocking affects social/messaging UX per backend rules; server rejects disallowed interactions.

## Permission matrix (client visibility)

| Capability | physician | specialist | resident | admin | moderator | support_staff |
|------------|-----------|------------|----------|-------|-----------|---------------|
| Main app (complete profile) | Yes | Yes | Yes | Yes | Yes | Yes |
| Create case | Yes | Yes | Yes | Yes | No* | No* |
| Edit/delete own case content | Owner | Owner | Owner | Owner + mod** | mod** | No |
| Moderation panel | No | No | No | Yes | Yes | Yes |
| Manage user roles | No | No | No | Yes | No | No |
| Ban users | No | No | No | Yes | Yes | No |
| Recommendation manager UI | Case*** | Case*** | Case*** | Yes | No | No |
| Approve recommendation | Case*** | Case*** | Case*** | Yes | No | No |
| Export case (web) | No | No | No | Yes | No | No |
| Admin moderation nav item | No | No | No | Yes | Yes | Yes |

\*Unless backend grants otherwise; client uses `canCreateMedicalCase`.  
\*\*Owner or `admin` / `moderator` on case/discussion header actions.  
\*\*\*Requires `managerRoles` plus case relationship (`recommendationAccess.ts`).

## Recommendations

- **Managers** draft and edit recommendations on cases they own, are assigned to, contribute to, or if admin.
- **Approvers** are owner, assignee, or admin (`isRecommendationApprover`).
- Approval blocked client-side when `warningState !== 'none'` on draft (`isApprovalBlockedByWarning`); server must validate similarly.

## Cases and discussions

- `useCaseHeaderActions` / `useDiscussionHeaderActions`: edit/delete for author or admin/moderator.
- Case management panels (recommendations list): `isAdmin` checks for some admin-only controls.

## Notifications routing

Moderation-related notification types may deep-link to `/admin/moderation` (`src/core/Notifications/route.ts`) when user can access panel.

## Server reference

Align permission rules with **RecoMedAPI** docs, then update `moderationAccess.ts`, `userCapabilities.ts`, and `recommendationAccess.ts` when server rules change.
