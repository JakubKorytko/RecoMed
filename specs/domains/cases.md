# Cases

**Backend:** Refer to **RecoMedAPI** docs · OpenAPI tag `cases` at `/api/docs/`

Routes:
- `app/(tabs)/cases.tsx` - List with tabs and filters
- `app/case/[id].tsx` - Case detail
- `app/case/new.tsx` - Create or edit (modal, `?id=` for edit)
- `app/case/recommendations/[id].tsx` - Full recommendations workspace

Core: `src/core/Cases/`, `CaseDetail/`, `CaseNew/`

## Cases list (`/(tabs)/cases`)

Data (parallel `useAPI`):
- `cases$getAllCases`
- `cases$getMyCases`
- `cases$getDoctorQueue`
- `cases$getUrgentCases`

Tabs: `contentGroup` `cases.status` + `cases.additionalFilters`
- `all`, `myCases`, `doctorQueue`, plus status keys with counts
- `activeTab` selects which list and status to show

Filters (`QuickFilters`):
- `SortFilter`: latest, urgent, etc.
- `?urgent=1` or `true` deep-links to urgent filter (`router.replace` with param)

Search: client-side `searchQuery` filters visible list

Layout: `CasesCompact` / `CasesWide` via `useResponsiveLayout`

Actions:
- `onCasePress` -> `/case/:id`
- `onCreateCase` -> `/case/new` (if `userCanCreateCase`)
- `onUrgentCasesPress` sets urgent filter

Revalidate on focus: `/cases`, `/(tabs)/cases`

## Case detail (`app/case/[id].tsx`)

API:
- `cases$getCaseById`
- `cases$getRecommendations`
- `cases$getCaseHistory`

Features:
- Compact / Wide layouts (`CaseDetailCompact`, `CaseDetailWide`)
- Header actions via `useCaseHeaderActions` (edit, report, share, etc.)
- `ImageViewerModal` for case images
- `ReportModal` for users; moderation actions for admin/moderator

Comments:
- `CaseComments` thread with `CommentInput`, `CommentThread`
- Optimistic patch: `appendCaseComment` on post, then `revalidateCase`
- `useCaseDetailCommentComposer`: `replyingTo`, `scrollToEnd` on reply, `postScrollCommentId` for scroll-into-view after post
- `MeasuredRepliesExpandProvider` for expandable reply measurement

Recommendations on detail:
- Inline list + approve via `cases$approveRecommendation`
- `onOpenRecommendations` -> `/case/recommendations/:id`

Workflow:
- `onStateTransition` -> `cases$changeCaseState`; refreshes case + history
- `CaseManagementPanels` (wide): compliance card, recommendations summary, state transitions, export

History: `cases$getCaseHistory` events displayed in management area

## New / edit case (`app/case/new.tsx`)

`CaseNewProvider` with sections:
- `UrgentBanner`
- `CaseTitleField`
- `PatientInfoSection` (age, gender)
- `SymptomsSection` (presets + custom)
- `DescriptionField`, `CurrentMedicationsField`, `DiagnosisField`, `TreatmentField`
- `ComplianceSection` (consent, deidentified, legal hold)
- `ImageUploadSection`
- `TagsSection`

Edit mode: `?id=` loads `cases$getCaseById` (weak hook when no id)

Submit flow (`useNewCaseFormActions`):
- `validateSubmission` (title, description, age, symptoms, deidentified on create)
- `submitCase` create/update API
- `uploadPendingImages` for pending attachments after case id known
- `APISessionCache` invalidation, navigate to case detail

Draft persistence: `useNewCasePersistence` (local `Storage`, excludes `uploadedImages` blobs)

## Case images / attachments

- Pick via `ImageUploader.pickImageFromLibrary`
- Pending drafts in form state (status: `pending` | `uploading` | `uploaded` | `failed` | `existing`)
- Upload on submit: `ImageUploader.upload('caseAttachments', { caseId, type, description })`
- Detail view: `CaseImages` grid, tap opens `ImageViewerModal`

## Management panels (authors / doctors / admins)

`CaseDetail`/`CaseManagementPanels`:
- Compliance summary
- `CaseManagementRecommendationsList` with approve
- Workflow state buttons from `cases.status` content group
- `ExportCaseButton`

Access helpers in `recommendationAccess.ts` for approve/manage roles.

## Scroll-to-comment context

- `scrollOffsetYRef` tracks thread scroll position
- `postScrollCommentId` + `clearPostScrollComment` drive scroll target after new comment
- `setReplyingToAndScroll` scrolls composer into view when replying
