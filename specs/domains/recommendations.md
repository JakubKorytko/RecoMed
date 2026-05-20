# Recommendations

**Backend:** Refer to **RecoMedAPI** docs (AI / cases, recommendation endpoints).

Routes:
- Inline on `app/case/[id].tsx` (summary + approve)
- `app/case/recommendations/[id].tsx` - Full manager screen

Core: `src/core/Recommendations/`
- `Recommendation/` - Single approved recommendation card
- `RecommendationsList/` - List with draft cards
- `RecommendationsManager/` - Doctor draft editor
- `CaseManagementRecommendationsList` - Compact panel on case detail

Access: `recommendationAccess.ts`
- `isRecommendationManager` - doctor role + case assignment rules
- `isRecommendationApprover` - who can approve final recommendation
- `isApprovalBlockedByWarning` - blocks approve when `warningState` requires review (non-admin)

## Recommendations screen (`case/recommendations/[id]`)

API:
- `cases$getCaseById`
- `cases$getRecommendations`
- `cases$getRecommendationEvents` (review audit trail)

`canManage` from `isRecommendationManager`:
- Header sparkles action -> `cases$generateRecommendation` { language }
- `RecommendationsManager` draft editor
- Read-only card for non-managers

Generate draft:
- Shows generating spinner
- `refreshAll` on success

## Recommendation card UI

`Recommendation` component shows:
- `text`, `isFinal` badge, confidence %, `warningState` label, rationale
- `RecommendationEvidenceSection` - citations / evidence links
- Approve button (if `isRecommendationApprover`); disabled when `approvalBlockedByWarning` for non-admin
- Delete, start override for managers

Warning states: content keys `cases.warningStates.*`

## Draft vs approved states

List renders mix of:
- `RecommendationDraft` items (pending doctor review)
- Approved `Recommendation` (`isFinal`, confidence, `warningState`)

`RecommendationsManager`:
- `draftCard` state: mode `create` | `override`, `text`, `rationale`, `overrideTargetId`
- `submitOverride` -> `cases$overrideRecommendation`
- create/save draft endpoints via `callAPI` in manager
- Review events timeline from `getRecommendationEvents`

## Approvals

Case detail: `cases$approveRecommendation` from management list or card
- `APISessionCache.invalidateCaseData` on success
- Error modal on failure

Screen list: `handleApprove` per item in `RecommendationsList`

Admin can approve despite warning block; other approvers cannot when `isApprovalBlockedByWarning`.

## Backend alignment

Fields mirror API models:
- `confidence` 0-1 displayed as percent
- `warningState` enum drives UI blockers
- `citations` on override (`doctor-override-note` default)
- `isFinal` marks accepted recommendation

AI generation uses `language` param matching interaction checker pattern.
