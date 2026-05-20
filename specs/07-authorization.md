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

## Feature flags (`EXPO_PUBLIC_BETA_*`)

Parsed in `src/utils/featureFlags.ts`. Examples:

- `betaExtendedProfile` -> privacy/security page, verification, follow, reputation
- `betaExpandedChats` -> attachments, expanded chat actions
- `betaDrugCategories` -> drug categories UI, active physicians
- `betaMarketing` -> marketing resources
- `betaBoldStatements` -> gradual bold statement surfaces

Flags hide experimental UI; they do not grant server permissions.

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
