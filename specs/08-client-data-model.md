# Client Data Model

## Layout

| Location | Contents |
|----------|----------|
| `src/api/endpoints/<domain>/models/*.model.ts` | API-shaped interfaces (camelCase in TS) |
| `src/api/endpoints/<domain>/models/index.ts` | Re-exports |
| `src/api/endpoints/<domain>/models/types.ts` | Enums, unions, small types |
| `src/api/endpoints/<domain>/models/request.types.ts` | Request bodies where split out |
| `src/core/<Feature>/types.ts` | UI-only or composed types |
| `src/types/` | Cross-cutting (`filters.ts`, `misc.ts`, `env.d.ts`) |

Domains with model folders: **user**, **cases**, **discussions**, **messages**, **notifications**, **drugs**, **feed**, **uploads**, **reports**, **stats**.

## DjangoTransform conventions

`src/api/helpers/transformer.ts`:

- **Outgoing** (`DjangoTransform.to`): object keys camelCase -> snake_case (nested objects recurse).
- **Incoming** (`DjangoTransform.from`): snake_case -> camelCase.
- Arrays and primitives pass through unchanged.
- `bindRoutes` JSON.stringify's transformed bodies; responses are transformed before model typing in route handlers.

Type-level mapping uses `type-fest` `CamelCase` / `SnakeCase` in `internal.types.ts` (`DjangoValue`, `DjangoOriginalValue`).

## Endpoint binding pattern

```text
bindRoutes({ route templates })
  -> .get / .post / .patch / .delete
  -> optional transform (User, PaginatedResponse, etc.)
  -> exported as $methodName on API object
```

Method keys combine as `domain$methodName` in `APIMethods` (e.g. `discussions$getDiscussionById`).

## Shared API types

`src/api/types/internal.types.ts`:

```typescript
type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
```

List endpoints often unwrap `results` in transforms (e.g. drugs, cases, discussions, messages, notifications).

`src/api/index.ts` exports **`APITypes`** namespace aggregating endpoint model types for use in core (`APITypes.Cases.MedicalCase`, etc.).

## Representative models

### User (`User.model.ts`)

`id`, `email`, `role`, `specialization`, `hospital`, `avatar`, `isProfileComplete`, `verificationStatus`, social counts, ban fields, `name`, etc.

### Cases

| Model | Purpose |
|-------|---------|
| `MedicalCase` | Case header, status, owner, assignee, contributors |
| `CaseComment` | Thread comments |
| `CaseContentRevision` / `CaseCommentRevision` | Edit history |
| `CaseDeletionRecord` / `CaseCommentDeletionRecord` | Moderation removals |
| `RecommendationDraft` | In-progress recommendation |
| `RecommendationReviewEvent` | Approval workflow events |
| `CaseWorkflowEvent`, `AuditEvent` | Timeline / audit |

### Discussions

| Model | Purpose |
|-------|---------|
| `Discussion` | Thread root |
| `DiscussionReply` | Replies |
| `DiscussionContentRevision` / `DiscussionReplyRevision` | Edits |
| `DiscussionDeletionRecord` / `DiscussionReplyDeletionRecord` | Removals |

### Messages

`Conversation`, `Message`, `MessageAttachment`. User models also include `PrivacySettings`, `ActiveSession`, `SavedPost`, `VerificationStatus`, `VerificationRequest`, `VerificationSubmission`.

### Drugs

`DrugInfo`, `DrugSearchResult`, `InteractionResult`, `CheckInteractionsResponse`, etc.

### Other

`Notification`, `FeedItem`, `ContentReport`, upload presign responses, `CommunityStats`.

## Domain types in core

Core hooks and components define supplementary types (filters, composer state, patch events) under `src/core/<Feature>/types.ts`. These are not sent verbatim to the API unless mapped in call params.

Example: `src/core/Messages/types.ts`, `src/core/CaseDetail/types.ts`.

## Pagination usage

| API | Paginated endpoint | Client transform |
|-----|-------------------|------------------|
| cases | `getAllCases` | Often maps to `MedicalCase[]` |
| discussions | `getAllDiscussions` | Unwraps `results` |
| messages | `getConversations` | Unwraps `results` |
| notifications | `getNotifications` | Keeps or unwraps per hook |
| drugs | `getAllDrugs` | Unwraps to `DrugInfo[]` |

Hooks use `useAPI` with params for filters; infinite scroll patterns live in core hooks (see domain specs).

## OpenAPI sync policy

- **Manual maintenance**: TypeScript models are hand-written to match the **RecoMedAPI** contract (refer to **RecoMedAPI** docs and published OpenAPI).
- On backend schema changes: update the matching `*.model.ts`, request types, and endpoint transforms; run `npm run ts-check`.
- No OpenAPI code generator in this repo today.
- Prefer matching field names in camelCase on the client to Django snake_case on the wire via `DjangoTransform`.

## Revision and deletion records

Deletion records capture snapshots and actors for moderated removals:

- Cases: `CaseDeletionRecord`, `CaseCommentDeletionRecord`
- Discussions: `DiscussionDeletionRecord`, `DiscussionReplyDeletionRecord`

Revision models store historical content for audit/display in detail screens. UI treats them as read-only history fed by dedicated API endpoints (see `cases` and `discussions` endpoint modules).

## Related specs

- [12-api-integration.md](12-api-integration.md) - `useAPI` / `callAPI`
- [domains/*.md](domains/) - per-entity screens and workflows
