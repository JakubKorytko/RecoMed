# Physician Verification

**Backend:** Refer to **RecoMedAPI** docs. Endpoints under `/api/users/` (`verification`, `verification_requests`, `:id/review_verification`).

Routes:
- `app/settings/verification.tsx` - user-facing status and submission form
- `app/admin/moderation.tsx` - moderator queue (see [moderation.md](moderation.md))

Core: `src/core/Verification/`, `src/core/ProfileEdit/VerificationBanner/`, `src/core/Moderation/VerificationRequests/`

## States

`VerificationStatus.status` is one of `none`, `pending`, `verified`, `rejected` (`src/api/endpoints/user/models/VerificationStatus.model.ts`).

| State | What the user sees | Can submit |
|-------|--------------------|------------|
| `none` | Form | Yes |
| `pending` | "Pending review" card with the submitted details | No |
| `verified` | "Verified" card with the submitted details | No |
| `rejected` | Moderator reason plus the form | Yes (resubmit) |

`canSubmit` is `status === 'none' || status === 'rejected'` in `Content.tsx`. Empty detail rows are not rendered.

## Submission

API: `user$getVerification` (GET), `user$submitVerification` (POST).

Body (`VerificationSubmission`): `institution`, `credentials`, `licenseNumber`, optional `note`. Keys are converted to snake_case on the wire.

Submitting sets the state to `pending` and replaces any earlier request of the same user.

## Who can read the details

Only the owner and moderators or admins receive the submitted details and `rejectReason`. Every other user receives the status only (the backend uses a separate public serializer for `User.verificationStatus`). The client never shows another user's submitted details.

## Profile banner

`VerificationBanner` on Edit profile and Complete profile reads `user$getVerification` and shows the real state. It links to `/settings/verification`. It is not a static "verified" badge.

## Moderator review

API: `user$getVerificationRequests` (queue), `user$reviewVerification` (POST `:userId`).

Body: `{ decision: 'approve' | 'reject', reason, submittedAt }`.

- `reason` is required for `reject` (max 500 characters).
- `submittedAt` is the timestamp of the request the moderator saw. If the user resubmitted or another moderator acted in the meantime the server answers 409, the client shows `verification.moderation.reviewFailed` and refreshes the queue.
- Nobody can review their own request.
- After approval the user sees "A moderator approved your credentials." on the verification screen.
